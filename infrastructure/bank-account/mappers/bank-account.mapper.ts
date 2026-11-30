/**
 * @summary
 * Maps Bank Account values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { BankAccount } from "@domain/bank-account/entities/bank-account.entity"
import { EntityId } from "@/value-objects"
import { bankAccount } from "@db-schemas/bank-account.schema"

/**
 * @summary
 * Maps a bank account persistence row into a domain entity.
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
 * const ACCOUNT = ToDomain(ROW);
 */
export function ToDomain(
  row: typeof bankAccount.$inferSelect
): BankAccount {
  return BankAccount.create(
    {
      portfolioId: EntityId.create(row.portfolioId),
      bankId: EntityId.create(row.bankId),
      agency: row.agency,
      accountNumber: row.accountNumber,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    },
    row.id
  )
}

/**
 * @summary
 * Maps a bank account domain entity into persistence data.
 *
 * @remarks
 * Unwraps domain value objects into their primitive database
 * representations.
 *
 * @param entity - Bank account domain entity.
 *
 * @returns Row insert values.
 *
 * @example
 * const ACCOUNT = ToInsert(ACCOUNT);
 */
export function ToInsert(
  entity: BankAccount
): typeof bankAccount.$inferInsert {
  return {
    portfolioId: entity.portfolioId,
    bankId: entity.bankId,
    agency: entity.agency,
    accountNumber: entity.accountNumber,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }
}

/**
 * @summary
 * Maps a bank account entity into update values.
 *
 * @remarks
 * Omits `createdAt` and `updatedAt`. The first never changes;
 * the second refreshes via `$onUpdate`.
 *
 * @param entity - Bank account domain entity.
 *
 * @returns Row update values.
 *
 * @example
 * const ACCOUNT = ToUpdate(ACCOUNT);
 */
export function ToUpdate(
  entity: BankAccount
): Partial<typeof bankAccount.$inferInsert> {
  return {
    portfolioId: entity.portfolioId,
    bankId: entity.bankId,
    agency: entity.agency,
    accountNumber: entity.accountNumber,
  }
}
