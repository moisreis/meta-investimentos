/**
 * @summary
 * Provides the Use Portfolio Performance Window hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useSharedPerformanceWindow } from "@/presentation/parts/hooks/use-shared-performance-window.hook"
import type { EntityComboboxItem } from "@/presentation/parts/components/entity-combobox"
import type { PortfolioRow } from "@/presentation/types/portfolio-row.types"

import { PORTFOLIO_PERFORMANCE_ALL_PORTFOLIOS_VALUE } from "../settings/labels.settings"

interface UsePortfolioPerformanceWindowOptions {
  portfolios: PortfolioRow[]
  portfolioId: string
  onPortfolioChange: (portfolioId: string) => void
}

/**
 * @summary
 * Owns the portfolio picker of the calculate confirm dialog.
 *
 * @remarks
 * Translates portfolio rows into picker items and delegates the
 * clear-to-all fallback to the shared window hook.
 *
 * @param options - The portfolio list, the selection and the
 *   change callback.
 *
 * @returns The picker options and the change handler.
 */
function usePortfolioPerformanceWindow({
  portfolios,
  portfolioId,
  onPortfolioChange,
}: UsePortfolioPerformanceWindowOptions) {
  const items: EntityComboboxItem[] = portfolios.map(
    (portfolio) => ({
      id: portfolio.id,
      name: portfolio.name,
      description: portfolio.acronym,
    })
  )

  const { handleChange } = useSharedPerformanceWindow({
    items,
    selectedId: portfolioId,
    fallbackValue: PORTFOLIO_PERFORMANCE_ALL_PORTFOLIOS_VALUE,
    onChange: onPortfolioChange,
  })

  return {
    portfolioId,
    items,
    handlePortfolioChange: handleChange,
  }
}

export { usePortfolioPerformanceWindow }
