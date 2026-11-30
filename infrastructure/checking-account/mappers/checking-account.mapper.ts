/**
 * @summary
 * Maps Checking Account values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { CheckingAccount } from "@domain/checking-account/entities/checking-account.entity"
import { EntityId, SignedMoney } from "@/value-objects"
import { checkingAccount } from "@db-schemas/checking-account.schema"

/**
 * @summary
 * Maps a checking account persistence row into a domain entity.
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
 * const BALANCE = ToDomain(ROW);
 */
export function ToDomain(
  row: typeof checkingAccount.$inferSelect
): CheckingAccount {
  return CheckingAccount.create(
    {
      bankAccountId: EntityId.create(row.bankAccountId),
      date: row.date,
      value: SignedMoney.create(row.value),
    },
    row.id
  )
}

/**
 * @summary
 * Maps a checking account domain entity into persistence data.
 *
 * @remarks
 * Unwraps domain value objects into their primitive database
 * representations.
 *
 * @param entity - Checking account domain entity.
 *
 * @returns Row insert values.
 *
 * @example
 * const BALANCE = ToInsert(BALANCE);
 */
export function ToInsert(
  entity: CheckingAccount
): typeof checkingAccount.$inferInsert {
  return {
    bankAccountId: entity.bankAccountId,
    date: entity.date,
    value: entity.value.value.toString(),
  }
}

/**
 * @summary
 * Maps a checking account entity into update values.
 *
 * @remarks
 * Schema has no timestamp columns; body is identical to
 * `ToInsert`.
 *
 * @param entity - Checking account domain entity.
 *
 * @returns Row update values.
 *
 * @example
 * const BALANCE = ToUpdate(BALANCE);
 */
export function ToUpdate(
  entity: CheckingAccount
): Partial<typeof checkingAccount.$inferInsert> {
  return {
    bankAccountId: entity.bankAccountId,
    date: entity.date,
    value: entity.value.value.toString(),
  }
}
