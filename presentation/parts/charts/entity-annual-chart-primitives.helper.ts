/**
 * @summary
 * Provides the shared entity annual chart primitives.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import type { PerformanceSnapshot } from "@/lib/performance/period-window.calculator"

// The twelve months of the year, in calendar order.
export const MONTH_COUNT = 12

// Parses a numeric snapshot field to a finite amount.
export function ToAmount(
  value: string | null | undefined
): number {
  if (value === null || value === undefined) return 0
  const PARSED = Number.parseFloat(value)
  return Number.isFinite(PARSED) ? PARSED : 0
}

// Names the month of an index with the short `pt-BR` label,
// so the axis of a twelve-month series stays readable.
export function FormatMonthLabel(
  year: number,
  monthIndex: number
): string {
  return new Intl.DateTimeFormat("pt-BR", {
    month: "short",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, monthIndex, 1)))
}

// Groups the snapshots of a year by calendar month, keeping
// only the months that actually hold a snapshot.
export function GroupSnapshotsByMonth(
  snapshots: readonly PerformanceSnapshot[],
  year: number
): Map<number, PerformanceSnapshot[]> {
  const BY_MONTH = new Map<number, PerformanceSnapshot[]>()

  for (const snapshot of snapshots) {
    const DATE = new Date(snapshot.date)
    if (DATE.getUTCFullYear() !== year) continue

    const MONTH = DATE.getUTCMonth()
    const CURRENT = BY_MONTH.get(MONTH)
    BY_MONTH.set(
      MONTH,
      CURRENT ? [...CURRENT, snapshot] : [snapshot]
    )
  }

  for (const [month, monthSnapshots] of BY_MONTH) {
    BY_MONTH.set(
      month,
      [...monthSnapshots].sort((left, right) =>
        left.date.localeCompare(right.date)
      )
    )
  }

  return BY_MONTH
}

// Reads the last snapshot of a month, or `null` when the
// month holds no snapshot.
export function ReadClosingSnapshot(
  byMonth: ReadonlyMap<number, PerformanceSnapshot[]>,
  month: number
): PerformanceSnapshot | null {
  const SNAPSHOTS = byMonth.get(month)
  if (!SNAPSHOTS || SNAPSHOTS.length === 0) return null
  return SNAPSHOTS[SNAPSHOTS.length - 1]
}
