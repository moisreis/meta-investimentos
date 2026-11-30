/**
 * @summary
 * Describes _clock.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { vi } from "vitest"

const FIXED_DATE = new Date("2026-01-15T12:00:00.000Z")

export function useFixedClock(): void {
  vi.useFakeTimers({ now: FIXED_DATE })
}

export function useRealClock(): void {
  vi.useRealTimers()
}

export function getFixedDate(): Date {
  return new Date(FIXED_DATE)
}

export function advanceTime(ms: number): void {
  vi.advanceTimersByTime(ms)
}
