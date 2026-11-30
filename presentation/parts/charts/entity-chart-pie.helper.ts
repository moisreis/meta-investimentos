/**
 * @summary
 * Provides the entity chart pie helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import type {
  EntityChartPoint,
  EntityChartSeries,
} from "./entity-chart.types"

// A slice of a pie ring, flattened into the shape recharts
// reads from a `Pie`.
export interface EntityChartSlice {
  // Name of the slice, shown in the legend and the tooltip.
  name: string
  // Value that sizes the slice.
  value: number
}

/**
 * @summary
 * Flattens the chart points into the slices of a ring.
 *
 * @remarks
 * A `pie` chart reads a single series, so each point becomes
 * one
 * slice named after its category label. A point with no value
 * for that series becomes a zero slice rather than a gap: a
 * ring
 * has no axis to break, and a zero-sized arc is the honest
 * rendering of a holding worth nothing.
 *
 * Exported so the mapping can be asserted without a browser,
 * like the other pure helpers of this module.
 *
 * @param series - The first series of the chart, which owns the
 *                 slice values.
 * @param points - The points of the chart, read as slices.
 *
 * @returns The slices, in the same order as the points.
 *
 * @example
 * const SLICES = BuildPieSlices(SERIES[0], MODEL.points);
 */
export function BuildPieSlices(
  series: EntityChartSeries | undefined,
  points: readonly EntityChartPoint[]
): EntityChartSlice[] {
  if (!series) return []

  return points.map((point) => ({
    name: point.label,
    value: point.values[series.key] ?? 0,
  }))
}

/**
 * @summary
 * Sums the slices of a ring.
 *
 * @remarks
 * The center of a distribution states the whole, so it is the
 * sum of the parts rather than the largest part. Recharts does
 * the same arithmetic internally, and this keeps the two in step
 * by reading the same slice list.
 *
 * @param slices - The slices of the ring.
 *
 * @returns The total of every slice.
 *
 * @example
 * const TOTAL = SumPieSlices(SLICES);
 */
export function SumPieSlices(
  slices: readonly EntityChartSlice[]
): number {
  return slices.reduce((total, slice) => total + slice.value, 0)
}

/**
 * @summary
 * Reads the center of a pie chart from the label view box.
 *
 * @remarks
 * Recharts types the view box handed to a pie label as the union
 * of the cartesian and the polar view boxes, and only the polar
 * one carries `cx` and `cy`. The ring measures its center from
 * those two coordinates, so the box is narrowed by key presence
 * here and the coordinated are re-read as numbers, without ever
 * casting the union.
 *
 * @param box - The view box handed to the pie center label,
 *   `undefined` while recharts has not positioned the ring.
 *
 * @returns The ring center, or `null` while the box lacks
 *   the polar coordinates.
 *
 * @example
 * const CENTER = ReadPieCenter(VIEW_BOX);
 */
export function ReadPieCenter(
  box: object | null | undefined
): { x: number; y: number } | null {
  if (!box) return null
  if (!("cx" in box) || !("cy" in box)) return null
  if (typeof box.cx !== "number" || typeof box.cy !== "number") {
    return null
  }
  return { x: box.cx, y: box.cy }
}
