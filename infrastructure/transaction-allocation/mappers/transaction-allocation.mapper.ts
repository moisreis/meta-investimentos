/**
 * @summary
 * Maps Transaction Allocation values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { TransactionAllocation } from "@domain/transaction-allocation/entities/transaction-allocation.entity"
import { EntityId, QuotaQuantity } from "@/value-objects"
import { transactionAllocation } from "@db-schemas/transaction-allocation.schema"

/**
 * @summary
 * Maps a transaction allocation persistence row into a domain
 * entity.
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
 * const ALLOC = ToDomain(ROW);
 */
export function ToDomain(
  row: typeof transactionAllocation.$inferSelect
): TransactionAllocation {
  return TransactionAllocation.create(
    {
      applicationId: EntityId.create(row.applicationId),
      withdrawId: EntityId.create(row.withdrawId),
      quotasConsumed: QuotaQuantity.create(row.quotasConsumed),
      version: row.version,
      createdAt: row.createdAt,
    },
    row.id
  )
}

/**
 * @summary
 * Maps a transaction allocation domain entity into persistence
 * data.
 *
 * @remarks
 * Unwraps domain value objects into their primitive database
 * representations.
 *
 * @param entity - Transaction allocation domain entity.
 *
 * @returns Row insert values.
 *
 * @example
 * const ALLOC = ToInsert(ALLOC);
 */
export function ToInsert(
  entity: TransactionAllocation
): typeof transactionAllocation.$inferInsert {
  return {
    applicationId: entity.applicationId,
    withdrawId: entity.withdrawId,
    quotasConsumed: entity.quotasConsumed.value.toString(),
    version: entity.version,
    createdAt: entity.createdAt,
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
 * @param entity - Transaction allocation domain entity.
 *
 * @returns Row update values.
 *
 * @example
 * const ALLOC = ToUpdate(ALLOC);
 */
export function ToUpdate(
  entity: TransactionAllocation
): Partial<typeof transactionAllocation.$inferInsert> {
  return {
    applicationId: entity.applicationId,
    withdrawId: entity.withdrawId,
    quotasConsumed: entity.quotasConsumed.value.toString(),
  }
}
