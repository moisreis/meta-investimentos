/**
 * @summary
 * Maps Benchmark History values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { BenchmarkHistory } from "@domain/benchmark-history/entities/benchmark-history.entity"
import { EntityId, SignedPercentage } from "@/value-objects"
import { benchmarkHistory } from "@db-schemas/benchmark-history.schema"

/**
 * @summary
 * Maps a benchmark history persistence row into a domain entity.
 *
 * @remarks
 * Reconstructs domain value objects from their persisted
 * primitive representations.
 *
 * @param row - Database row returned by **Drizzle**.
 *
 * @returns The hydrated entity.
 *
 * @example
 * const RECORD = ToDomain(ROW);
 */
export function ToDomain(
  row: typeof benchmarkHistory.$inferSelect
): BenchmarkHistory {
  return BenchmarkHistory.create(
    {
      benchmarkId: EntityId.create(row.benchmarkId),
      date: row.date,
      rate: SignedPercentage.create(row.rate),
      createdAt: row.createdAt,
    },
    row.id
  )
}

/**
 * @summary
 * Maps a benchmark history domain entity into persistence data.
 *
 * @remarks
 * Unwraps domain value objects into their primitive database
 * representations.
 *
 * @param entity - Benchmark history domain entity.
 *
 * @returns Row insert values.
 *
 * @example
 * const RECORD = ToInsert(RECORD);
 */
export function ToInsert(
  entity: BenchmarkHistory
): typeof benchmarkHistory.$inferInsert {
  return {
    benchmarkId: entity.benchmarkId,
    date: entity.date,
    rate: entity.rate.value.toString(),
    createdAt: entity.createdAt,
  }
}

/**
 * @summary
 * Maps a benchmark history entity into update values.
 *
 * @remarks
 * Omits `createdAt`. It never changes after creation.
 *
 * @param entity - Benchmark history domain entity.
 *
 * @returns Row update values.
 *
 * @example
 * const RECORD = ToUpdate(RECORD);
 */
export function ToUpdate(
  entity: BenchmarkHistory
): Partial<typeof benchmarkHistory.$inferInsert> {
  return {
    benchmarkId: entity.benchmarkId,
    date: entity.date,
    rate: entity.rate.value.toString(),
  }
}
