/**
 * @summary
 * Provides the Load Session Portfolios helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { RequireSessionUser } from "@/lib/auth/require-session"
import { PortfolioContainer } from "@/presentation/composition/portfolio.container"

import { ToPortfolioRows } from "@/presentation/mappers/portfolio-row.mapper"
import type { PortfolioRow } from "@/presentation/types/portfolio-row.types"

export interface LoadSessionPortfoliosOutput {
  userId: string
  portfolios: PortfolioRow[]
}

/**
 * @summary
 * Resolves the session user and their portfolios.
 *
 * @remarks
 * Resolves the session through the shared auth helper, lists the
 * portfolios visible to that actor through the container, and
 * returns both the user id and the portfolio rows. A manager
 * sees every portfolio; other users see only their own. Returns
 * null when there is no active session.
 *
 * @returns The user id and portfolios, or `null`.
 *
 * @example
 * const BUNDLE = await LoadSessionPortfolios();
 */
export async function LoadSessionPortfolios(): Promise<LoadSessionPortfoliosOutput | null> {
  const USER = await RequireSessionUser()

  if (!USER) return null

  const { list: LIST_PORTFOLIOS } = PortfolioContainer()
  const PORTFOLIOS = await LIST_PORTFOLIOS.execute({
    userId: USER.id,
    role: USER.role,
  })

  return {
    userId: USER.id,
    portfolios: ToPortfolioRows(PORTFOLIOS),
  }
}
