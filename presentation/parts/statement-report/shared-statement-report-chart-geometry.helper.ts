/**
 * @summary
 * Provides the shared statement report chart geometry helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

/**
 * @summary
 * Describes a ring segment as an SVG path.
 *
 * @remarks
 * Draws the outer arc, the inner arc back and closes the shape,
 * so the segment is a piece of a ring. The angles are measured
 * in degrees from the positive x axis, counterclockwise, with
 * the screen y axis pointing down. A semicircle runs from 180 to
 * 0.
 */
export function DescribeDonutSlice(
  cx: number,
  cy: number,
  outer: number,
  inner: number,
  startAngle: number,
  endAngle: number
): string {
  const OUTER_START = PolarToCartesian(cx, cy, outer, startAngle)
  const OUTER_END = PolarToCartesian(cx, cy, outer, endAngle)
  const INNER_START = PolarToCartesian(cx, cy, inner, startAngle)
  const INNER_END = PolarToCartesian(cx, cy, inner, endAngle)
  const LARGE_ARC = endAngle - startAngle > 180 ? 1 : 0
  // A segment that opens towards a larger angle sweeps
  // counterclockwise on screen, which is an SVG sweep of `0`
  // because the screen y axis points down. A segment that
  // closes towards a smaller angle, like the gauge dial,
  // sweeps the other way. The inner arc walks the ring back,
  // so it always sweeps opposite to the outer arc.
  const OUTER_SWEEP = endAngle >= startAngle ? 0 : 1
  const INNER_SWEEP = 1 - OUTER_SWEEP

  return [
    `M ${OUTER_START.x} ${OUTER_START.y}`,
    `A ${outer} ${outer} 0 ${LARGE_ARC} ${OUTER_SWEEP} ${OUTER_END.x} ${OUTER_END.y}`,
    `L ${INNER_END.x} ${INNER_END.y}`,
    `A ${inner} ${inner} 0 ${LARGE_ARC} ${INNER_SWEEP} ${INNER_START.x} ${INNER_START.y}`,
    "Z",
  ].join(" ")
}

/**
 * @summary
 * Places a point of a ring on the screen plane.
 *
 * @remarks
 * Angles are measured in degrees from the positive x axis,
 * counterclockwise, with the screen y axis pointing down.
 */
export function PolarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angle: number
): { x: number; y: number } {
  const RADIANS = (angle * Math.PI) / 180
  return {
    x: cx + radius * Math.cos(RADIANS),
    y: cy - radius * Math.sin(RADIANS),
  }
}
