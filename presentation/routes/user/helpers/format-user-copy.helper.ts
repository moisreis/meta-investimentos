/**
 * @summary
 * Provides the User copy formatters.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Formats the delete dialog description with the name.
export function FormatDeleteUserDescription(
  name: string
): string {
  return (
    `Deseja excluir o usuário "${name}"? ` +
    "Esta ação não pode ser desfeita."
  )
}
