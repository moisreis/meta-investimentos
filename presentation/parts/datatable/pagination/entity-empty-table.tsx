/**
 * @summary
 * Renders the Entity Empty Table UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import type { ComponentType } from "react"

import { Button } from "@/presentation/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/presentation/ui/empty"

export interface EntityEmptyTableProps {
  icon?: ComponentType<{ size?: number; stroke?: number }>
  title: string
  description?: string
  primaryActionLabel?: string
  onPrimaryAction?: () => void
  secondaryActionLabel?: string
  onSecondaryAction?: () => void
}

/**
 * @summary
 * Renders the empty state placeholder of an entity table.
 *
 * @remarks
 * Props-driven wrapper around the shared `Empty` primitive.
 * Shows an optional icon, a title, an optional description and
 * up to two actions wired to the route callbacks. Stays generic
 * so every route composes its own copy through the settings
 * files.
 *
 * @param props - Props of the entity empty table.
 *
 * @returns The entity empty table placeholder.
 *
 * @example
 * <EntityEmptyTable icon={IconWallet} title="Novidades"
 *   description="Nenhum item por aqui."
 *   primaryActionLabel="Criar"
 *   onPrimaryAction={handleCreate} />
 */
function EntityEmptyTable({
  icon: Icon,
  title,
  description,
  primaryActionLabel,
  onPrimaryAction,
  secondaryActionLabel,
  onSecondaryAction,
}: EntityEmptyTableProps) {
  const HAS_ACTIONS = Boolean(
    primaryActionLabel || secondaryActionLabel
  )

  return (
    <Empty>
      <EmptyHeader>
        {Icon ? (
          <EmptyMedia variant="icon">
            <Icon />
          </EmptyMedia>
        ) : null}
        <EmptyTitle>{title}</EmptyTitle>
        {description ? (
          <EmptyDescription>{description}</EmptyDescription>
        ) : null}
      </EmptyHeader>

      {HAS_ACTIONS ? (
        <EmptyContent className="flex-row justify-center gap-2">
          {primaryActionLabel && onPrimaryAction ? (
            <Button onClick={onPrimaryAction}>
              {primaryActionLabel}
            </Button>
          ) : null}
          {secondaryActionLabel && onSecondaryAction ? (
            <Button
              variant="outline"
              onClick={onSecondaryAction}
            >
              {secondaryActionLabel}
            </Button>
          ) : null}
        </EmptyContent>
      ) : null}
    </Empty>
  )
}

export { EntityEmptyTable }
