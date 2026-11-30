/**
 * @summary
 * Provides the Withdrawal copy formatters.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Copy used to describe the row before a single reverse.
export function FormatReverseWithdrawalDescription(
  movementLabel: string
): string {
  return `Deseja reverter o resgate de ${movementLabel}? O lançamento será marcado como estornado.`
}
