/**
 * @summary
 * Renders the Entity Datatable Ghost Button UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { ComponentType, JSX } from "react"

import { Button } from "@/presentation/ui/button"

export interface EntityDatatableGhostButtonProps {
  // Icon rendered before the label.
  icon: ComponentType<{ size?: number; stroke?: number }>
  // Button content.
  label: string
  // Opens the flow behind the button.
  onClick?: () => void
}

/**
 * @summary
 * Renders the quiet action button a datatable toolbar carries
 * beside its filters.
 *
 * @remarks
 * Ghost styled, so the toolbar keeps its filters as the thing
 * the eye lands on and the action reads as a way out rather than
 * another filter. The icon leads and the label follows, which is
 * what keeps a row legible when several of them sit next to each
 * other.
 *
 * Most entities add with `EntityDatatableAddItemButton`. This is
 * the same button for the actions that are not an add: importing
 * a file, running a calculation, generating a report.
 *
 * @param props - Props of the ghost action button.
 *
 * @returns The ghost action button.
 *
 * @example
 * <EntityDatatableGhostButton
 *   icon={IconFileText}
 *   label={STATEMENT_DATATABLE.GENERATE_REPORT_LABEL}
 *   onClick={openDialog}
 * />
 */
function EntityDatatableGhostButton({
  icon: Icon,
  label,
  onClick,
}: EntityDatatableGhostButtonProps): JSX.Element {
  return (
    <Button
      type="button"
      variant="ghost"
      className="font-normal text-muted-foreground"
      onClick={onClick}
    >
      <Icon />
      <span>{label}</span>
    </Button>
  )
}

export { EntityDatatableGhostButton }
