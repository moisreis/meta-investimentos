/**
 * @summary
 * Maps Benchmark values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Benchmark } from "@domain/benchmark/entities/benchmark.entity"
import { benchmark } from "@db-schemas/benchmark.schema"

/**
 * @summary
 * Maps a benchmark persistence row into a domain entity.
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
 * const BENCH = ToDomain(ROW);
 */
export function ToDomain(
  row: typeof benchmark.$inferSelect
): Benchmark {
  return Benchmark.create(
    {
      acronym: row.acronym,
      name: row.name,
      createdAt: row.createdAt,
    },
    row.id
  )
}

/**
 * @summary
 * Maps a benchmark domain entity into persistence data.
 *
 * @remarks
 * Unwraps domain value objects into their primitive database
 * representations.
 *
 * @param entity - Benchmark domain entity.
 *
 * @returns Row insert values.
 *
 * @example
 * const BENCH = ToInsert(BENCH);
 */
export function ToInsert(
  entity: Benchmark
): typeof benchmark.$inferInsert {
  return {
    acronym: entity.acronym,
    name: entity.name,
    createdAt: entity.createdAt,
  }
}

/**
 * @summary
 * Maps a benchmark entity into update values.
 *
 * @remarks
 * Omits `createdAt`. It never changes after creation.
 *
 * @param entity - Benchmark domain entity.
 *
 * @returns Row update values.
 *
 * @example
 * const BENCH = ToUpdate(BENCH);
 */
export function ToUpdate(
  entity: Benchmark
): Partial<typeof benchmark.$inferInsert> {
  return {
    acronym: entity.acronym,
    name: entity.name,
  }
}
