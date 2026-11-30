/**
 * @summary
 * Renders the Portfolio Performance Calculate Button UI
 * component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { IconCalculator } from "@tabler/icons-react"
import type { JSX } from "react"

import { EntityDatatableGhostButton } from "@/presentation/parts/components/entity-datatable-ghost-button"

import { PORTFOLIO_PERFORMANCE_CALCULATE } from "../settings/labels.settings"

export interface PortfolioPerformanceCalculateButtonProps {
  onClick?: () => void
}

/**
 * @summary
 * Renders the portfolio performance calculate action button.
 *
 * @remarks
 * Replaces the add-item button of the shared datatable kit,
 * since performances are calculated instead of created manually.
 * Ghost styled with the calculator icon and the calculation
 * copy.
 *
 * @param props - The click handler.
 *
 * @returns The calculate button.
 */
function PortfolioPerformanceCalculateButton(
  props: PortfolioPerformanceCalculateButtonProps
): JSX.Element {
  const { onClick } = props

  return (
    <EntityDatatableGhostButton
      icon={IconCalculator}
      label={PORTFOLIO_PERFORMANCE_CALCULATE.BUTTON_LABEL}
      onClick={onClick}
    />
  )
}

export { PortfolioPerformanceCalculateButton }
