/**
 * @summary
 * Provides the Load Portfolio Performances helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { RequireSessionUser } from "@/lib/auth/require-session"
import { PortfolioPerformanceContainer } from "@/presentation/composition/portfolio-performance.container"
import { ToPortfolioPerformanceRows } from "@/presentation/mappers/portfolio-performance-row.mapper"
import { ToPortfolioRows } from "@/presentation/mappers/portfolio-row.mapper"
import type { PortfolioPerformanceRow } from "@/presentation/types/portfolio-performance-row.types"
import type { PortfolioRow } from "@/presentation/types/portfolio-row.types"

// Data resolved by the performance list loader.
export interface LoadedPortfolioPerformanceList {
  performances: PortfolioPerformanceRow[]
  portfolios: PortfolioRow[]
}

/**
 * @summary
 * Resolves the session user, the user portfolios, and the
 * performance records calculated across those portfolios.
 *
 * @remarks
 * Derives the acting user from the session, lists the portfolios
 * visible to that actor and delegates the performance query to
 * the bulk lookup use case. A manager sees every user's
 * snapshots. Returns null when there is no active session.
 *
 * @returns The loaded performance list, or `null`.
 *
 * @example
 * const LOADED = await LoadPortfolioPerformances();
 */
export async function LoadPortfolioPerformances(): Promise<LoadedPortfolioPerformanceList | null> {
  const USER = await RequireSessionUser()

  if (!USER) return null

  const { list: LIST_PORTFOLIOS, listAll: LIST_PERFORMANCES } =
    PortfolioPerformanceContainer()

  const PORTFOLIOS = await LIST_PORTFOLIOS.execute({
    userId: USER.id,
    role: USER.role,
  })
  const PERFORMANCES = await LIST_PERFORMANCES.execute({
    portfolioIds: PORTFOLIOS.map((portfolio) => portfolio.id),
  })

  return {
    performances: ToPortfolioPerformanceRows(PERFORMANCES),
    portfolios: ToPortfolioRows(PORTFOLIOS),
  }
}
