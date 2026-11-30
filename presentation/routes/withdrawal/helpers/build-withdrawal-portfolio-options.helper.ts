/**
 * @summary
 * Provides the Build Withdrawal Portfolio Options helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { BuildPortfolioOptions } from "@/presentation/mappers/portfolio-option.mapper"
import type { PortfolioRow } from "@/presentation/types/portfolio-row.types"
import type { WithdrawalPortfolioOption } from "../types/withdrawal-add.types"

/**
 * @summary
 * Derives the portfolio options of the add withdrawal form.
 *
 * @param portfolios - The portfolios of the session user.
 *
 * @returns The portfolio options, ordered by name.
 */
export function BuildWithdrawalPortfolioOptions(
  portfolios: PortfolioRow[]
): WithdrawalPortfolioOption[] {
  return BuildPortfolioOptions(portfolios)
}
