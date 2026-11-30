/**
 * @summary
 * Provides the Fund copy formatters.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Formats the delete dialog description with the name.
export function FormatDeleteFundDescription(
  name: string
): string {
  return (
    `Deseja excluir o fundo "${name}"? ` +
    "Esta ação não pode ser desfeita."
  )
}
