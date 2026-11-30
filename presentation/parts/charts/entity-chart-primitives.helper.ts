/**
 * @summary
 * Provides the shared entity chart primitives.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

// Names a chart container id inside the scope of its screen,
// so the generated gradients and the injected colors of the
// portfolio never collide with the ones of the position.
export function ChartId(scope: string, name: string): string {
  return `${scope}-${name}`
}

// Parses a numeric snapshot field to a finite amount, keeping
// a missing value missing so a month without a return leaves
// a gap in the series instead of dropping it.
export function ToNullableAmount(
  value: string | null | undefined
): number | null {
  if (value === null || value === undefined) return null
  const PARSED = Number.parseFloat(value)
  return Number.isFinite(PARSED) ? PARSED : null
}
