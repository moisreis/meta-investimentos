/**
 * @summary
 * Provides the Bank Account copy formatters.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Copy used to describe the row before a single delete.
export function FormatDeleteBankAccountDescription(
  accountLabel: string
): string {
  return `Deseja excluir a conta ${accountLabel}? Esta ação não pode ser desfeita.`
}
