/**
 * @summary
 * Provides the Checking Account copy formatters.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Copy used to describe the row before a single delete.
export function FormatDeleteCheckingAccountDescription(
  accountLabel: string,
  dateLabel: string
): string {
  return `Deseja excluir o saldo de ${accountLabel} referente a ${dateLabel}? Esta ação não pode ser desfeita.`
}
