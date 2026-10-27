/**
 * @summary
 * Datatable copy for the quota list screen.
 *
 * @author Moisés Reis
 *
 * @date 2026-09-26
 */
export const QUOTA_DATATABLE = {
  // Fund filter accessible label.
  FILTER_FUND_LABEL: "Filtrar por fundo",

  // Fund filter placeholder.
  FILTER_FUND_PLACEHOLDER: "Selecione o fundo",

  // Date range filter placeholder.
  FILTER_DATE_PLACEHOLDER: "Selecione um período",

  // Fund column header.
  COLUMN_FUND: "Fundo",

  // Date column header.
  COLUMN_DATE: "Data",

  // Price column header.
  COLUMN_PRICE: "Preço da cota",
} as const

// KPI copy for the quota list.
export const QUOTA_KPI = {
  // Total quotas KPI title.
  ROW_COUNT_TITLE: "Cotas",

  // Total quotas KPI comparison.
  ROW_COUNT_COMPARISON: "cotas registradas",

  // Funds KPI title.
  FUND_COUNT_TITLE: "Fundos",

  // Funds KPI comparison.
  FUND_COUNT_COMPARISON: "fundos vinculados",

  // Latest date KPI title.
  LAST_DATE_TITLE: "Última cota",

  // Latest date KPI comparison.
  LAST_DATE_COMPARISON: "data mais recente",
} as const

// Empty state copy for the quota list.
export const QUOTA_EMPTY = {
  TITLE: "Nenhuma cota registrada",
  DESCRIPTION:
    "As cotações dos fundos aparecem aqui quando forem registradas.",
} as const
