/**
 * @summary
 * Maps Account values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Account } from "@domain/account/entities/account.entity"
import { EntityId } from "@/value-objects"
import { account } from "@db-schemas/account.schema"

/**
 * @summary
 * Maps an account persistence row into a domain entity.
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
  row: typeof account.$inferSelect
): Account {
  return Account.create(
    {
      providerId: row.providerId,
      accountId: row.accountId,
      userId: EntityId.create(row.userId),
      accessToken: row.accessToken,
      refreshToken: row.refreshToken,
      idToken: row.idToken,
      accessTokenExpiresAt: row.accessTokenExpiresAt,
      refreshTokenExpiresAt: row.refreshTokenExpiresAt,
      scope: row.scope,
      password: row.password,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    },
    row.id
  )
}

/**
 * @summary
 * Maps an account domain entity into persistence data.
 *
 * @remarks
 * Unwraps domain value objects into their primitive database
 * representations.
 *
 * @param entity - Account domain entity.
 *
 * @returns Row insert values.
 *
 * @example
 * const ACCOUNT = ToInsert(ACCOUNT);
 */
export function ToInsert(
  entity: Account
): typeof account.$inferInsert {
  return {
    providerId: entity.providerId,
    accountId: entity.accountId,
    userId: entity.userId,
    accessToken: entity.accessToken,
    refreshToken: entity.refreshToken,
    idToken: entity.idToken,
    accessTokenExpiresAt: entity.accessTokenExpiresAt,
    refreshTokenExpiresAt: entity.refreshTokenExpiresAt,
    scope: entity.scope,
    password: entity.password,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }
}

/**
 * @summary
 * Maps an account entity into update values.
 *
 * @remarks
 * Omits `createdAt` and `updatedAt`. The first never changes;
 * the second refreshes via `$onUpdate`.
 *
 * @param entity - Account domain entity.
 *
 * @returns Row update values.
 *
 * @example
 * const ACCOUNT = ToUpdate(ACCOUNT);
 */
export function ToUpdate(
  entity: Account
): Partial<typeof account.$inferInsert> {
  return {
    providerId: entity.providerId,
    accountId: entity.accountId,
    userId: entity.userId,
    accessToken: entity.accessToken,
    refreshToken: entity.refreshToken,
    idToken: entity.idToken,
    accessTokenExpiresAt: entity.accessTokenExpiresAt,
    refreshTokenExpiresAt: entity.refreshTokenExpiresAt,
    scope: entity.scope,
    password: entity.password,
  }
}
