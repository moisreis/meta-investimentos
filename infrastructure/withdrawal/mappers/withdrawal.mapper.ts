/**
 * @summary
 * Maps Withdrawal values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Withdrawal } from "@domain/withdrawal/entities/withdrawal.entity"
import {
  EntityId,
  PositiveMoney,
  QuotaQuantity,
} from "@/value-objects"
import { withdrawal } from "@db-schemas/withdrawal.schema"

/**
 * @summary
 * Maps a withdrawal persistence row into a domain entity.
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
 * const WD = ToDomain(ROW);
 */
export function ToDomain(
  row: typeof withdrawal.$inferSelect
): Withdrawal {
  return Withdrawal.create(
    {
      positionId: EntityId.create(row.positionId),
      date: row.date,
      amount: PositiveMoney.create(row.amount),
      quotas: QuotaQuantity.create(row.quotas),
      reversedAt: row.reversedAt,
      reversedByUserId: row.reversedByUserId
        ? EntityId.create(row.reversedByUserId)
        : null,
      version: row.version,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    },
    row.id
  )
}

/**
 * @summary
 * Maps a withdrawal domain entity into persistence data.
 *
 * @remarks
 * Unwraps domain value objects into their primitive database
 * representations.
 *
 * @param entity - Withdrawal domain entity.
 *
 * @returns Row insert values.
 *
 * @example
 * const WD = ToInsert(WD);
 */
export function ToInsert(
  entity: Withdrawal
): typeof withdrawal.$inferInsert {
  return {
    positionId: entity.positionId,
    date: entity.date,
    amount: entity.amount.value.toString(),
    quotas: entity.quotas.value.toString(),
    reversedAt: entity.reversedAt,
    reversedByUserId: entity.reversedByUserId,
    version: entity.version,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }
}

/**
 * @summary
 * Maps an entity into update values.
 *
 * @remarks
 * Omits `createdAt`, `updatedAt` and `version`. The first never
 * changes; the second refreshes via `$onUpdate`. `version` is
 * managed by the repository to implement optimistic locking.
 *
 * @param entity - Withdrawal domain entity.
 *
 * @returns Row update values.
 *
 * @example
 * const WD = ToUpdate(WD);
 */
export function ToUpdate(
  entity: Withdrawal
): Partial<typeof withdrawal.$inferInsert> {
  return {
    positionId: entity.positionId,
    date: entity.date,
    amount: entity.amount.value.toString(),
    quotas: entity.quotas.value.toString(),
    reversedAt: entity.reversedAt,
    reversedByUserId: entity.reversedByUserId,
  }
}
