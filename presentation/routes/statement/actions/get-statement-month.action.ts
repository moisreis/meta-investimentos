"use server"

import { RequireSessionUser } from "@/lib/auth/require-session"
import { StatementContainer } from "@/presentation/composition/statement.container"
import { AssertPortfolioAccess } from "@/presentation/parts/authz/shared-resource-access.helper"
import {
  ActionFailure,
  ActionSuccess,
  RejectInput,
  ToActionFailure,
  type ActionResult,
} from "@/presentation/presenters/action-result.presenter"

import { GENERATE_STATEMENT_SCHEMA } from "../validations/statement-actions.validation"

/**
 * Availability of the statement report of a month.
 */
export interface StatementMonthAvailability {
  // True when every reading the report needs exists.
  available: boolean
}

/**
 * @summary
 * Checks whether the statement report of a month can be
 * rendered.
 *
 * @remarks
 * The report cannot state the month meta without the IPCA
 * reading of the reference month, so opening a report whose
 * month holds no reading fails mid-render. This action runs
 * the same index resolution the report builder runs, only
 * for the reference month, so the browser can refuse to
 * open a file that would end in an error page. Resolves the
 * session first and scopes the portfolio ownership through
 * the acting user, never trusting the id on its own.
 *
 * @explanation
 * Call from the open-report flow before opening the file
 * url, so the user gets an in-app message instead of a blank
 * tab.
 *
 * @param input - The untrusted portfolio and month payload.
 *
 * @returns Whether the report of the month can be rendered.
 *
 * @example
 * const RESULT = await getStatementMonthAction({
 *   portfolioId: "portfolio-1",
 *   month: "2026-07",
 * });
 *
 * @author Moisés Reis
 *
 * @date 2026-10-20
 */
export async function getStatementMonthAction(
  input: unknown
): Promise<ActionResult<StatementMonthAvailability>> {
  const USER = await RequireSessionUser()

  if (!USER) {
    return ActionFailure("Faça login para continuar.")
  }

  const PARSED = GENERATE_STATEMENT_SCHEMA.safeParse(input)

  if (!PARSED.success) {
    return RejectInput(PARSED.error)
  }

  try {
    const { portfolioId: PORTFOLIO_ID, month: MONTH } =
      PARSED.data

    await AssertPortfolioAccess(USER, PORTFOLIO_ID)

    const AVAILABLE = await ResolveIpcaAvailability(MONTH)

    return ActionSuccess({ available: AVAILABLE })
  } catch (cause) {
    return ToActionFailure(
      cause,
      "Não foi possível verificar o relatório."
    )
  }
}

/**
 * Resolves whether the IPCA benchmark holds a reading for
 * the provided month, through the same index resolution the
 * report builder runs.
 */
async function ResolveIpcaAvailability(
  month: string
): Promise<boolean> {
  const { resolveIpcaAvailability } = StatementContainer()

  return resolveIpcaAvailability(month)
}
