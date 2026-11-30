/**
 * @summary
 * Provides the Shared Performance Calculation helpers.
 *
 * @remarks
 * Both calculation routes resolve the session, validate a date
 * window, plan one unit per target and day and publish progress
 * from a background job. Only the target lookup, plan builder and
 * job store differ, so the routes pass those as callbacks and the
 * flow itself stays in one place.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { z } from "zod"

import {
  RequireSessionUser,
  type SessionUser,
} from "@/lib/auth/require-session"
import { LogError } from "@/lib/log/logger"
import type { AuditEntityName } from "@/presentation/parts/audit/shared-audit-entities.settings"
import { ActionAudited } from "@/presentation/parts/audit/shared-log-action.helper"
import {
  ActionFailure,
  RejectInput,
  ToActionFailure,
  ToFailureMessage,
  type ActionResult,
} from "@/presentation/presenters/action-result.presenter"

// Milliseconds in a single calendar day.
const DAY_MS = 24 * 60 * 60 * 1000

// Builds the UTC midnight of a `yyyy-MM-dd` day key.
function ParseDayKey(key: string): Date {
  return new Date(`${key}T00:00:00.000Z`)
}

// Counts the inclusive calendar days of a period.
function CountInclusiveDays(from: Date, to: Date): number {
  return Math.round((to.getTime() - from.getTime()) / DAY_MS) + 1
}

// A route target, identified by the id used in its plan.
interface SharedPerformanceTarget {
  id: string
}

// A route plan unit, carrying the day to calculate.
interface SharedPerformanceUnit {
  date: Date
}

// Job callbacks the two routes supply to the shared flow.
interface PerformanceCalculationJobHooks<TUnit> {
  // Resolves the calculation use case when the job starts.
  getCalculate: () => (unit: TUnit) => Promise<unknown>

  // Publishes the running counters after each unit.
  updateJob: (
    id: string,
    patch: { calculated: number; skipped: number }
  ) => void

  // Writes the terminal status of the job.
  completeJob: (
    id: string,
    status: "success" | "error",
    error?: string | null
  ) => void

  // Scope used when a background failure is logged.
  logScope: string

  // Safe description sent to the browser on a job failure.
  failureDescription: string
}

// Everything the start action needs from its route.
interface StartPerformanceCalculationOptions<
  TValues extends { from: string; to: string },
  TTarget extends SharedPerformanceTarget,
  TUnit extends SharedPerformanceUnit,
> extends PerformanceCalculationJobHooks<TUnit> {
  input: unknown
  schema: z.ZodType<TValues>
  listTargets: (actor: SessionUser) => Promise<TTarget[]>
  getTargetId: (values: TValues) => string | null
  notFoundMessage: string
  buildPlan: (
    targetIds: string[],
    from: Date,
    to: Date
  ) => TUnit[]
  createJob: (input: {
    count: number
    daysTotal: number
  }) => string
  auditEntity: AuditEntityName
}

/**
 * @summary
 * Starts a performance calculation for a route.
 *
 * @remarks
 * The session user is resolved before the payload is validated,
 * and the acting user always comes from the session. Targets are
 * listed for that actor, narrowed to one id when requested and
 * turned into a target × date plan. A manager sees every user's
 * targets. The job id is audited as soon as the background loop
 * is launched.
 *
 * @param options - The route's schema, lookups and job callbacks.
 *
 * @returns The job id, or a failure result.
 *
 * @example
 * const RESULT = await StartPerformanceCalculation({
 *   input,
 *   schema: START_SCHEMA,
 *   listTargets: (actor) =>
 *     LIST.execute({ userId: actor.id, role: actor.role }),
 *   getTargetId: (values) => values.portfolioId,
 *   // ...the remaining route callbacks.
 * })
 */
async function StartPerformanceCalculation<
  TValues extends { from: string; to: string },
  TTarget extends SharedPerformanceTarget,
  TUnit extends SharedPerformanceUnit,
>(
  options: StartPerformanceCalculationOptions<
    TValues,
    TTarget,
    TUnit
  >
): Promise<ActionResult<string>> {
  const USER = await RequireSessionUser()

  if (!USER) {
    return ActionFailure("Faça login para continuar.")
  }

  const PARSED = options.schema.safeParse(options.input)

  if (!PARSED.success) {
    return RejectInput(PARSED.error)
  }

  try {
    const TARGETS = await options.listTargets(USER)

    const TARGET_ID = options.getTargetId(PARSED.data)

    let SELECTED = TARGETS

    if (TARGET_ID !== null) {
      const TARGET = TARGETS.find(
        (candidate) => candidate.id === TARGET_ID
      )

      if (!TARGET) {
        return ActionFailure(options.notFoundMessage)
      }

      SELECTED = [TARGET]
    }

    const FROM = ParseDayKey(PARSED.data.from)
    const TO = ParseDayKey(PARSED.data.to)

    const PLAN = options.buildPlan(
      SELECTED.map((target) => target.id),
      FROM,
      TO
    )

    if (PLAN.length === 0) {
      return ActionFailure("Nenhum cálculo a processar.")
    }

    const JOB_ID = options.createJob({
      count: SELECTED.length,
      daysTotal: CountInclusiveDays(FROM, TO),
    })

    void RunPerformanceCalculationJob({
      jobId: JOB_ID,
      plan: PLAN,
      hooks: options,
    })

    return ActionAudited(JOB_ID, {
      userId: USER.id,
      action: "CALCULATED",
      entity: options.auditEntity,
      entityId: JOB_ID,
    })
  } catch (cause) {
    return ToActionFailure(
      cause,
      "Não foi possível iniciar o cálculo."
    )
  }
}

interface RunPerformanceCalculationJobInput<TUnit> {
  jobId: string
  plan: TUnit[]
  hooks: PerformanceCalculationJobHooks<TUnit>
}

/**
 * @summary
 * Runs a calculation plan and publishes its progress.
 *
 * @remarks
 * A null calculation result is a skipped day, such as a weekend
 * without a quote. The real cause of a failure stays in the server
 * log, while the job snapshot only carries a safe message.
 *
 * @param input - The job id, plan and route callbacks.
 */
async function RunPerformanceCalculationJob<
  TUnit extends SharedPerformanceUnit,
>(
  input: RunPerformanceCalculationJobInput<TUnit>
): Promise<void> {
  const CALCULATE = input.hooks.getCalculate()

  try {
    if (input.plan.length === 0) {
      input.hooks.completeJob(input.jobId, "success")
      return
    }

    let calculated = 0
    let skipped = 0

    for (const UNIT of input.plan) {
      const RESULT = await CALCULATE(UNIT)

      if (RESULT === null) {
        skipped += 1
      } else {
        calculated += 1
      }

      input.hooks.updateJob(input.jobId, { calculated, skipped })
    }

    input.hooks.completeJob(input.jobId, "success")
  } catch (cause) {
    LogError(input.hooks.logScope, "cálculo falhou", cause)

    input.hooks.completeJob(
      input.jobId,
      "error",
      ToFailureMessage(cause, input.hooks.failureDescription)
    )
  }
}

export { StartPerformanceCalculation }
