/**
 * @summary
 * Provides the shared entity chart drawing constants.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

// Color of a reference line and of its label.
export const ENTITY_CHART_REFERENCE_COLOR =
  "var(--muted-foreground)"

// Outer radius of a pie ring, in pixels. Fixed so the ring
// fills the same box whatever the number of slices, and a
// portfolio holding two funds is not drawn twice the size
// of one holding twenty.
export const ENTITY_CHART_PIE_OUTER_RADIUS = 78

// Inner radius of a pie ring, in pixels. A third of the
// outer radius leaves a center wide enough for the total
// and its caption on two lines.
export const ENTITY_CHART_PIE_INNER_RADIUS =
  ENTITY_CHART_PIE_OUTER_RADIUS / 3

// Sweep of a whole ring, in degrees. Recharts defaults to
// 270, which draws a three-quarter gauge and leaves a visible
// seam in a single-slice distribution.
export const ENTITY_CHART_PIE_TOTAL_ANGLE = 360
