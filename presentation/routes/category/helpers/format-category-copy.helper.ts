/**
 * @summary
 * Provides the Category copy formatters.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Formats the delete dialog description with the name.
export function FormatDeleteCategoryDescription(
  name: string
): string {
  return (
    `Deseja excluir a categoria "${name}"? ` +
    "Esta ação não pode ser desfeita."
  )
}
