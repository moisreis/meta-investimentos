/**
 * @summary
 * Provides the Portfolio copy formatters.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { NormPortfolioAllocation } from "@/presentation/types/norms-portfolio.types"

/**
 * @summary
 * Formats the heading of the attached norms of the dialog.
 *
 * @param count - How many norms are attached.
 *
 * @returns The heading of the attached list.
 */
export function FormatAttachedNorms(count: number): string {
  return `Normas da carteira (${count})`
}

/**
 * @summary
 * Formats the heading of the summary under the trigger.
 *
 * @param count - How many norms are attached.
 *
 * @returns The heading of the summary.
 */
export function FormatNormSummaryTitle(count: number): string {
  const NOUN = count === 1 ? "norma" : "normas"
  const SUFFIX = count === 1 ? "configurada" : "configuradas"

  return `${count} ${NOUN} ${SUFFIX}`
}

/**
 * @summary
 * Formats the three bounds of one attached norm.
 *
 * @param row - The allocation the user typed.
 *
 * @returns The bounds of the row, in reading order.
 */
export function FormatNormSummaryBounds(
  row: NormPortfolioAllocation
): string {
  return (
    `Mín: ${row.minAllocation}% · ` +
    `Alvo: ${row.targetAllocation}% · ` +
    `Máx: ${row.maxAllocation}%`
  )
}

// Formats the delete dialog description with the name.
export function FormatDeletePortfolioDescription(
  name: string
): string {
  return (
    `Deseja excluir a carteira "${name}"? ` +
    "Esta ação não pode ser desfeita."
  )
}
