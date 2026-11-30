/**
 * @summary
 * Defines the Performance Calculation validation schema builder.
 *
 * @remarks
 * The two performance routes accept the same date window and the
 * same 366-day limit. Only the nullable id of the chosen target
 * differs, so each route supplies that one field and the shared
 * builder adds the period rules around it.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { z } from "zod"

import { DATE_SCHEMA } from "@/lib/validation/date.validation"

// Longest period accepted by the start calculation action, in
// calendar days.
const MAX_CALCULATION_DAYS = 366

// Milliseconds in a single calendar day.
const DAY_MS = 24 * 60 * 60 * 1000

// Counts the inclusive calendar days between two day keys.
function CountDays(from: string, to: string): number {
  const FROM = new Date(`${from}T00:00:00.000Z`)
  const TO = new Date(`${to}T00:00:00.000Z`)

  return Math.round((TO.getTime() - FROM.getTime()) / DAY_MS) + 1
}

/**
 * @summary
 * Builds the start calculation payload of a performance route.
 *
 * @param target - The route's nullable target id field.
 *
 * @returns The schema with the shared period rules applied.
 *
 * @example
 * const SCHEMA = BuildStartPerformanceCalculationSchema({
 *   portfolioId: ID_SCHEMA.nullable(),
 * })
 */
function BuildStartPerformanceCalculationSchema<
  TTarget extends z.ZodRawShape,
>(target: TTarget) {
  return z
    .object({
      ...target,
      from: DATE_SCHEMA,
      to: DATE_SCHEMA,
    })
    .refine(
      (values) => {
        const PERIOD = values as { from: string; to: string }

        return PERIOD.from <= PERIOD.to
      },
      {
        message: "O início do período deve ser anterior ao fim.",
        path: ["from"],
      }
    )
    .refine(
      (values) => {
        const PERIOD = values as { from: string; to: string }

        return (
          CountDays(PERIOD.from, PERIOD.to) <=
          MAX_CALCULATION_DAYS
        )
      },
      {
        message:
          "O período é muito longo. Reduza para até 366 dias.",
        path: ["to"],
      }
    )
}

export { BuildStartPerformanceCalculationSchema }
