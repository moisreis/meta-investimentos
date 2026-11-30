/**
 * @summary
 * Defines Entity Table Labels settings.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Copy, styles and constants for the entity data-table
// components. Follows the pt-BR interface language of
// the application.

// Empty-state message shown when the table has no rows.
export const ENTITY_TABLE_EMPTY_STATE_LABEL =
  "Nenhum registro encontrado."

// Message shown when the table has no rows because the
// filter matched none, which is not the same as having no
// records at all.
export const ENTITY_TABLE_NO_MATCH_STATE_LABEL =
  "Nenhum registro corresponde à busca."

// Accessible label of the body while its rows are pending.
export const ENTITY_TABLE_PENDING_LABEL = "Carregando registros"

// Placeholder rows drawn while the body is pending. Enough
// to fill the first page without drawing a row per page
// size the user may have picked.
export const ENTITY_TABLE_PENDING_ROW_COUNT = 8

// Placeholder cell widths, cycled across the columns so the
// pending body reads as a table instead of a wall of bars.
export const ENTITY_TABLE_PENDING_WIDTHS = [
  "w-24",
  "w-16",
  "w-20",
  "w-12",
] as const

// Background used by the sticky header row.
export const ENTITY_TABLE_HEADER_BG = "bg-background"

// Page sizes offered by the pagination dropdown.
export const ENTITY_TABLE_PAGE_SIZES = [
  10, 20, 30, 40, 50,
] as const

// Page size a list table opens with, before the user picks
// another one from the dropdown. Named here rather than typed
// into each table's initial state so the offering and the
// starting point cannot drift apart: a list reads as a list,
// not as the stub a ten row page makes of it.
export const ENTITY_TABLE_DEFAULT_PAGE_SIZE = 20

// Copy for the selection column.
export const ENTITY_TABLE_SELECT_ALL_LABEL = "Selecionar todos"
export const ENTITY_TABLE_SELECT_ROW_LABEL = "Selecionar linha"

// Pagination copy.
export const ENTITY_TABLE_PAGE_PREFIX_LABEL = "Página"
export const ENTITY_TABLE_PREVIOUS_PAGE_LABEL = "Anterior"
export const ENTITY_TABLE_NEXT_PAGE_LABEL = "Próxima"

// Copy for the bulk delete dialog.
export const ENTITY_TABLE_BULK_DELETE_TITLE =
  "Excluir itens selecionados"
export const ENTITY_TABLE_BULK_DELETE_CONFIRM_LABEL = "Excluir"
export const ENTITY_TABLE_BULK_DELETE_CANCEL_LABEL = "Cancelar"
