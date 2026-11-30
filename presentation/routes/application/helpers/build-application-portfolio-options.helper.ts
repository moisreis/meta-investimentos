/**
 * @summary
 * Provides the Build Application Portfolio Options helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { BuildPortfolioOptions } from "@/presentation/mappers/portfolio-option.mapper"
import type { ApplicationPortfolioOption } from "../types/application-add.types"
import type { PortfolioRow } from "@/presentation/types/portfolio-row.types"

/**
 * @summary
 * Derives the portfolio options of the add application form.
 *
 * @param portfolios - The portfolios of the session user.
 *
 * @returns The portfolio options, ordered by name.
 */
export function BuildApplicationPortfolioOptions(
  portfolios: PortfolioRow[]
): ApplicationPortfolioOption[] {
  return BuildPortfolioOptions(portfolios)
}
