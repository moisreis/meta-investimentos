/**
 * @summary
 * Provides the entity chart point flattening helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import type { EntityChartPoint } from "./entity-chart.types"

// A datum handed to recharts, flattened so every series key
// sits on the same level as the category label.
export type EntityChartDatum = Record<
  string,
  string | number | null
>

/**
 * @summary
 * Flattens the chart points into the rows recharts reads.
 *
 * @remarks
 * Spreads the values of each point next to its category label,
 * so a series key resolves as a top-level data key. A `null`
 * value is kept as `null`, which recharts draws as a gap instead
 * of a zero.
 *
 * @param points - The points of the chart.
 *
 * @returns The flattened rows, in the same order.
 *
 * @example
 * const DATA = FlattenChartPoints(MODEL.points);
 */
export function FlattenChartPoints(
  points: readonly EntityChartPoint[]
): EntityChartDatum[] {
  return points.map((point) => ({
    label: point.label,
    ...point.values,
  }))
}
