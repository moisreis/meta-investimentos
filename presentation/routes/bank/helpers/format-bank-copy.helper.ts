/**
 * @summary
 * Provides the Bank copy formatters.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Formats the delete dialog description with the name.
export function FormatDeleteBankDescription(
  name: string
): string {
  return (
    `Deseja excluir o banco "${name}"? ` +
    "Esta ação não pode ser desfeita."
  )
}
