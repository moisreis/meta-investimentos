/**
 * @summary
 * Maps Verification values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Verification } from "@domain/verification/entities/verification.entity"
import { verification } from "@db-schemas/verification.schema"

/**
 * @summary
 * Maps a verification persistence row into a domain entity.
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
 * const V = ToDomain(ROW);
 */
export function ToDomain(
  row: typeof verification.$inferSelect
): Verification {
  return Verification.create(
    {
      identifier: row.identifier,
      value: row.value,
      expiresAt: row.expiresAt,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    },
    row.id
  )
}

/**
 * @summary
 * Maps a verification domain entity into persistence data.
 *
 * @remarks
 * Unwraps domain value objects into their primitive database
 * representations.
 *
 * @param entity - Verification domain entity.
 *
 * @returns Row insert values.
 *
 * @example
 * const V = ToInsert(V);
 */
export function ToInsert(
  entity: Verification
): typeof verification.$inferInsert {
  return {
    identifier: entity.identifier,
    value: entity.value,
    expiresAt: entity.expiresAt,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }
}

/**
 * @summary
 * Maps an entity into update values.
 *
 * @remarks
 * Omits `createdAt` and `updatedAt`. The first never changes;
 * the second refreshes via `$onUpdate`.
 *
 * @param entity - Verification domain entity.
 *
 * @returns Row update values.
 *
 * @example
 * const V = ToUpdate(V);
 */
export function ToUpdate(
  entity: Verification
): Partial<typeof verification.$inferInsert> {
  return {
    identifier: entity.identifier,
    value: entity.value,
    expiresAt: entity.expiresAt,
  }
}
