/**
 * @summary
 * Provides the Load Session Statements helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { RequireSessionUser } from "@/lib/auth/require-session"
import { PortfolioContainer } from "@/presentation/composition/portfolio.container"
import { StatementContainer } from "@/presentation/composition/statement.container"
import { ToPortfolioRows } from "@/presentation/mappers/portfolio-row.mapper"
import { ToStatementRows } from "@/presentation/mappers/statement-row.mapper"
import type { PortfolioRow } from "@/presentation/types/portfolio-row.types"
import type { StatementRow } from "@/presentation/types/statement-row.types"

export interface LoadSessionStatementsOutput {
  userId: string
  portfolios: PortfolioRow[]
  statements: StatementRow[]
}

/**
 * @summary
 * Resolves the session user, their portfolios and the statements
 * of those portfolios.
 *
 * @remarks
 * Derives the acting user from the session, lists the portfolios
 * visible to that actor through the portfolio use case and lists
 * every statement of those portfolios in a single batched query.
 * A manager sees every user's statements. Returns null when
 * there is no active session.
 *
 * @returns The user id, portfolios and statements, or null.
 *
 * @example
 * const BUNDLE = await LoadSessionStatements();
 */
export async function LoadSessionStatements(): Promise<LoadSessionStatementsOutput | null> {
  const USER = await RequireSessionUser()

  if (!USER) return null

  const { list: LIST_PORTFOLIOS } = PortfolioContainer()
  const PORTFOLIOS = await LIST_PORTFOLIOS.execute({
    userId: USER.id,
    role: USER.role,
  })

  const { listByPortfolios: LIST_STATEMENTS } =
    StatementContainer()
  const STATEMENTS = await LIST_STATEMENTS.execute({
    portfolioIds: PORTFOLIOS.map((portfolio) => portfolio.id),
  })

  return {
    userId: USER.id,
    portfolios: ToPortfolioRows(PORTFOLIOS),
    statements: ToStatementRows(STATEMENTS),
  }
}
