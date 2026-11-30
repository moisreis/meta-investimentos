/**
 * @summary
 * Renders the Calculate Confirm UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import type { DateRange } from "react-day-picker"

import { SharedPerformanceCalculateConfirm } from "@/presentation/parts/dialogs/shared-performance-calculate-confirm"
import type { PortfolioRow } from "@/presentation/types/portfolio-row.types"

import { usePortfolioPerformanceWindow } from "../hooks/use-portfolio-performance-window.hook"
import {
  PORTFOLIO_PERFORMANCE_CALCULATE,
  PORTFOLIO_PERFORMANCE_DATATABLE,
} from "../settings/labels.settings"

interface PortfolioPerformanceCalculateConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  portfolios: PortfolioRow[]
  portfolioId: string
  onPortfolioChange: (value: string) => void
  dateRange: DateRange | undefined
  onDateRangeChange: (range: DateRange | undefined) => void
  pending: boolean
  error: string | null
  onConfirm: () => void
}

/**
 * @summary
 * Renders the portfolio performance confirm dialog.
 *
 * @remarks
 * Resolves the picker items through the route hook and supplies
 * the portfolio copy to the shared confirm dialog.
 *
 * @returns The confirm dialog.
 */
function PortfolioPerformanceCalculateConfirmDialog({
  open,
  onOpenChange,
  portfolios,
  portfolioId,
  onPortfolioChange,
  dateRange,
  onDateRangeChange,
  pending,
  error,
  onConfirm,
}: PortfolioPerformanceCalculateConfirmDialogProps) {
  const { items, handlePortfolioChange } =
    usePortfolioPerformanceWindow({
      portfolios,
      portfolioId,
      onPortfolioChange,
    })

  return (
    <SharedPerformanceCalculateConfirm
      open={open}
      onOpenChange={onOpenChange}
      targetFieldId="performance-calculate-portfolio"
      targetName="portfolio"
      targetId={portfolioId}
      onTargetChange={handlePortfolioChange}
      targetLabel={
        PORTFOLIO_PERFORMANCE_CALCULATE.FIELD_PORTFOLIO
      }
      targetDescription={
        PORTFOLIO_PERFORMANCE_CALCULATE.FIELD_PORTFOLIO_DESCRIPTION
      }
      targetPlaceholder={
        PORTFOLIO_PERFORMANCE_DATATABLE.FILTER_PORTFOLIO_PLACEHOLDER
      }
      targetEmptyLabel={
        PORTFOLIO_PERFORMANCE_CALCULATE.ALL_PORTFOLIOS_LABEL
      }
      items={items}
      dateRange={dateRange}
      onDateRangeChange={onDateRangeChange}
      datePlaceholder={
        PORTFOLIO_PERFORMANCE_DATATABLE.FILTER_DATE_PLACEHOLDER
      }
      title={PORTFOLIO_PERFORMANCE_CALCULATE.CONFIRM_TITLE}
      description={
        PORTFOLIO_PERFORMANCE_CALCULATE.CONFIRM_DESCRIPTION
      }
      dateRangeLabel={
        PORTFOLIO_PERFORMANCE_CALCULATE.FIELD_DATE_RANGE
      }
      error={error}
      pending={pending}
      onConfirm={onConfirm}
      cancelLabel={PORTFOLIO_PERFORMANCE_CALCULATE.CANCEL_BUTTON}
      confirmLabel={
        PORTFOLIO_PERFORMANCE_CALCULATE.CONFIRM_BUTTON
      }
      pendingLabel={
        PORTFOLIO_PERFORMANCE_CALCULATE.CONFIRM_PENDING_BUTTON
      }
    />
  )
}

export { PortfolioPerformanceCalculateConfirmDialog }
