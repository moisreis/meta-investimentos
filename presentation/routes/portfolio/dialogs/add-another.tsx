/**
 * @summary
 * Renders the Add Another UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityAddAnotherDialog } from "@/presentation/parts/dialogs/entity-add-another"
import { PORTFOLIO_DIALOG } from "@/presentation/routes/portfolio/settings/labels.settings"

export interface PortfolioAddAnotherDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onBack: () => void
  onAddAnother: () => void
}

/**
 * @summary
 * Renders the portfolio add-another prompt dialog.
 *
 * @remarks
 * Wires the shared add-another dialog with the portfolio copy
 * and the back/add-another handlers.
 *
 * @param props - Props of the portfolio add-another dialog.
 *
 * @returns The portfolio add-another prompt dialog.
 */
function PortfolioAddAnotherDialog({
  open,
  onOpenChange,
  onBack,
  onAddAnother,
}: PortfolioAddAnotherDialogProps) {
  return (
    <EntityAddAnotherDialog
      open={open}
      onOpenChange={onOpenChange}
      title={PORTFOLIO_DIALOG.ADD_ANOTHER_TITLE}
      description={PORTFOLIO_DIALOG.ADD_ANOTHER_DESCRIPTION}
      backLabel={PORTFOLIO_DIALOG.ADD_ANOTHER_BACK_LABEL}
      anotherLabel={PORTFOLIO_DIALOG.ADD_ANOTHER_ANOTHER_LABEL}
      onBack={onBack}
      onAddAnother={onAddAnother}
    />
  )
}

export { PortfolioAddAnotherDialog }
