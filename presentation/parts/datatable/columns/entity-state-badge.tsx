/**
 * @summary
 * Renders the Entity State Badge UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { ReactNode } from "react"

import { Badge } from "@/presentation/ui/badge"
import type { badgeVariants } from "@/presentation/ui/badge"
import type { VariantProps } from "class-variance-authority"

export interface EntityStateBadgeProps {
  matched: boolean

  // Label of the matched state.
  matchedLabel: string

  // Label of the unmatched state.
  unmatchedLabel: string

  // Icon rendered before the matched label.
  matchedIcon?: ReactNode

  // Icon rendered before the unmatched label.
  unmatchedIcon?: ReactNode

  // Optional badge variant for the matched state.
  matchedVariant?: VariantProps<typeof badgeVariants>["variant"]

  // Optional badge variant for the unmatched state.
  unmatchedVariant?: VariantProps<
    typeof badgeVariants
  >["variant"]
}

/**
 * @summary
 * Renders a cell whose whole content is one comparison.
 *
 * @remarks
 * Several columns carry a single yes-or-no: a reversed or an
 * active transaction, an application or a withdrawal. The
 * comparison decides both the wording and the tone, so the two
 * can never drift apart: by default matched is rendered with
 * `outline` and unmatched with `outline`, but callers may pass
 * per-state variants to color distinct kinds without changing
 * existing usages.
 *
 * Naming the two states as matched and unmatched rather than
 * after their contents is what lets one badge serve a status
 * column and a kind column alike.
 *
 * @param props - Props of the state badge.
 *
 * @returns The two-state badge.
 */
function EntityStateBadge({
  matched,
  matchedLabel,
  unmatchedLabel,
  matchedIcon,
  unmatchedIcon,
  matchedVariant = "outline",
  unmatchedVariant = "outline",
}: EntityStateBadgeProps) {
  return (
    <Badge variant={matched ? matchedVariant : unmatchedVariant}>
      {matched ? matchedIcon : unmatchedIcon}
      {matched ? matchedLabel : unmatchedLabel}
    </Badge>
  )
}

export { EntityStateBadge }
