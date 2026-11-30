/**
 * @summary
 * Provides the Position copy formatters.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Copy used to describe the row before a single reverse.
export function FormatReversePositionActivityDescription(
  movementLabel: string
): string {
  return `Deseja reverter a movimentação de ${movementLabel}? O lançamento será marcado como estornado.`
}
