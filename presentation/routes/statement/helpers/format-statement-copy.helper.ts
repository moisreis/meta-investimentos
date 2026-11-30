/**
 * @summary
 * Provides the Statement copy formatters.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Formats the delete dialog description with the period.
export function FormatDeleteStatementDescription(
  period: string,
  portfolioName: string
): string {
  const PORTFOLIO = portfolioName
    ? ` da carteira "${portfolioName}"`
    : ""

  return (
    `Deseja excluir o relatório de ${period}${PORTFOLIO}? ` +
    "Esta ação não pode ser desfeita."
  )
}
