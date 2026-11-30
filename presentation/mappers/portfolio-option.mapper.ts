/**
 * @summary
 * Maps portfolio rows onto picker options.
 *
 * @remarks
 * The acronym is the option description, so the picker shows the
 * portfolio name above the acronym, matching the `Carteira`
 * column of the datatables.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { PortfolioRow } from "@/presentation/types/portfolio-row.types"

export interface PortfolioOption {
  id: string
  name: string
  description: string
}

/**
 * @summary
 * Derives portfolio options from the loaded portfolios.
 *
 * @param portfolios - The portfolios of the session user.
 *
 * @returns The options, ordered by name in `pt-BR`.
 */
export function BuildPortfolioOptions(
  portfolios: PortfolioRow[]
): PortfolioOption[] {
  return portfolios
    .map((portfolio) => ({
      id: portfolio.id,
      name: portfolio.name,
      description: portfolio.acronym,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
}
