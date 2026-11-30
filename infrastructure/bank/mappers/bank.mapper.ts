/**
 * @summary
 * Maps Bank values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Bank } from "@domain/bank/entities/bank.entity"
import { bank } from "@db-schemas/bank.schema"

/**
 * @summary
 * Maps a bank persistence row into a domain entity.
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
 * const BANK = ToDomain(ROW);
 */
export function ToDomain(row: typeof bank.$inferSelect): Bank {
  return Bank.create(
    {
      code: row.code,
      name: row.name,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    },
    row.id
  )
}

/**
 * @summary
 * Maps a bank domain entity into persistence data.
 *
 * @remarks
 * Unwraps domain value objects into their primitive database
 * representations.
 *
 * @param entity - Bank domain entity.
 *
 * @returns Row insert values.
 *
 * @example
 * const BANK = ToInsert(BANK);
 */
export function ToInsert(
  entity: Bank
): typeof bank.$inferInsert {
  return {
    code: entity.code,
    name: entity.name,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }
}

/**
 * @summary
 * Maps a bank entity into update values.
 *
 * @remarks
 * Omits `createdAt` and `updatedAt`. The first never changes;
 * the second refreshes via `$onUpdate`.
 *
 * @param entity - Bank domain entity.
 *
 * @returns Row update values.
 *
 * @example
 * const BANK = ToUpdate(BANK);
 */
export function ToUpdate(
  entity: Bank
): Partial<typeof bank.$inferInsert> {
  return {
    code: entity.code,
    name: entity.name,
  }
}
