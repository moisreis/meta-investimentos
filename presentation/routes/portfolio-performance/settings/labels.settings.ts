/**
 * @summary
 * Datatable copy for the performance list screen.
 *
 * @author Moisés Reis
 *
 * @date 2026-09-26
 */
export const PORTFOLIO_PERFORMANCE_DATATABLE = {
  // Portfolio column header.
  COLUMN_PORTFOLIO: "Carteira",

  // Date column header.
  COLUMN_DATE: "Data",

  // Patrimony column header.
  COLUMN_PATRIMONY: "Patrimônio",

  // Quotas column header.
  COLUMN_QUOTAS: "Cotas",

  // Daily return column header.
  COLUMN_RETURN_DAILY: "Rentabilidade",

  // Portfolio filter placeholder.
  FILTER_PORTFOLIO_PLACEHOLDER: "Carteira",

  // Date range filter placeholder.
  FILTER_DATE_PLACEHOLDER: "Selecione um período",

  // Portfolio filter accessibility label.
  FILTER_PORTFOLIO_LABEL: "Filtrar por carteira",

  // Row actions menu.
  ROW_ACTIONS_LABEL: "Ações",
  ROW_DELETE_LABEL: "Excluir",

  // Single delete dialog.
  DELETE_TITLE: "Excluir performance",
  DELETE_CONFIRM_LABEL: "Excluir",
  DELETE_CANCEL_LABEL: "Cancelar",

  // Delete result toast copy.
  DELETE_SUCCESS_TITLE: "Performance excluída!",
  DELETE_SUCCESS_DESCRIPTION:
    "A performance foi excluída com sucesso.",
  DELETE_ERROR_TITLE: "Não foi possível excluir a performance",

  // Bulk delete result toast copy.
  BULK_DELETE_SUCCESS_TITLE: "Performances excluídas!",
  BULK_DELETE_SUCCESS_DESCRIPTION:
    "As performances foram excluídas com sucesso.",
  BULK_DELETE_ERROR_TITLE:
    "Não foi possível excluir as performances",
} as const

// KPI copy for the performance list.
export const PORTFOLIO_PERFORMANCE_KPI = {
  // Latest patrimony KPI title.
  PATRIMONY_TITLE: "Patrimônio total",

  // Latest patrimony KPI comparison.
  PATRIMONY_COMPARISON: "últimos cálculos por carteira",

  // Row count KPI title.
  ROW_COUNT_TITLE: "Performances",

  // Row count KPI comparison.
  ROW_COUNT_COMPARISON: "registros calculados",

  // Portfolio count KPI title.
  PORTFOLIO_COUNT_TITLE: "Carteiras",

  // Portfolio count KPI comparison.
  PORTFOLIO_COUNT_COMPARISON: "carteiras com cálculo",
} as const

// Empty state copy for the performance list.
export const PORTFOLIO_PERFORMANCE_EMPTY = {
  TITLE: "Nenhuma performance registrada",
  DESCRIPTION:
    "As performances das carteiras aparecem aqui quando forem registradas.",
} as const
