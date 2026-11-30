/**
 * @summary
 * Formats the labels of the entity data-table.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Formats the pagination summary for the selected rows.
export function FormatSelectedRowsLabel(
  selected: number,
  total: number
): string {
  return `${selected} de ${total} linha(s) selecionada(s).`
}

// Formats the page-size trigger label.
export function FormatPageSizeLabel(size: number): string {
  return `${size} linhas`
}

// Formats a page-size dropdown option.
export function FormatPageSizeDropdownLabel(
  size: number
): string {
  return `${size} por página`
}

// Formats the bulk delete button label.
export function FormatBulkDeleteButtonLabel(
  count: number
): string {
  return `Excluir todos(as) os ${count} itens`
}

// Formats the bulk delete dialog description.
export function FormatBulkDeleteDescription(
  count: number
): string {
  return `Deseja excluir ${count} itens? Esta ação não pode ser desfeita.`
}

// Maps a column alignment to its cell and header classes.
export function FormatEntityTableAlignClass(
  align: "start" | "center" | "end"
): string {
  if (align === "center") return "px-0 text-center"

  return align === "end" ? "px-3 text-right" : "px-3 text-left"
}
