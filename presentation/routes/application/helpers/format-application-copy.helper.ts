/**
 * @summary
 * Provides the Application copy formatters.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Copy used to describe the row before a single reverse.
export function FormatReverseApplicationDescription(
  movementLabel: string
): string {
  return `Deseja reverter a aplicação de ${movementLabel}? O lançamento será marcado como estornado.`
}
