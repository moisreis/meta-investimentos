/**
 * @summary
 * Maps Quota values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Quota } from "@domain/quota/entities/quota.entity"
import { EntityId, QuotaPrice } from "@/value-objects"
import { quota } from "@db-schemas/quota.schema"

/**
 * @summary
 * Maps a quota persistence row into a domain entity.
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
 * const QUOTA = ToDomain(ROW);
 */
export function ToDomain(row: typeof quota.$inferSelect): Quota {
  return Quota.create(
    {
      fundId: EntityId.create(row.fundId),
      date: row.date,
      price: QuotaPrice.create(row.price),
      createdAt: row.createdAt,
    },
    row.id
  )
}

/**
 * @summary
 * Maps a quota domain entity into persistence data.
 *
 * @remarks
 * Unwraps domain value objects into their primitive database
 * representations.
 *
 * @param entity - Quota domain entity.
 *
 * @returns Row insert values.
 *
 * @example
 * const QUOTA = ToInsert(QUOTA);
 */
export function ToInsert(
  entity: Quota
): typeof quota.$inferInsert {
  return {
    fundId: entity.fundId,
    date: entity.date,
    price: entity.price.value.toString(),
    createdAt: entity.createdAt,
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
 * @param entity - Quota domain entity.
 *
 * @returns Row update values.
 *
 * @example
 * const QUOTA = ToUpdate(QUOTA);
 */
export function ToUpdate(
  entity: Quota
): Partial<typeof quota.$inferInsert> {
  return {
    fundId: entity.fundId,
    date: entity.date,
    price: entity.price.value.toString(),
  }
}
