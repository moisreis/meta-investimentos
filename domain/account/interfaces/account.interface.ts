/**
 * @summary
 * Defines the Account contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Account } from "@domain/account/entities/account.entity"
import type { EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `Account` entities.
 *
 * @remarks
 * An `IAccount` persists, retrieves, and removes accounts.
 * Supports lookup by id, issuer, account id, and user id.
 *
 * @example
 * const ACC = await ACCOUNT_REPO.findById(ID);
 */
export interface IAccount {
  /**
   * @summary
   * Retrieves the account with the provided id.
   *
   * @remarks
   * Returns null when no account matches.
   *
   * @param id - The unique identifier of the account.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const ACC = await ACCOUNT_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<Account | null>

  /**
   * @summary
   * Retrieves the account for the provider and account id.
   *
   * @remarks
   * Returns null when no account matches.
   *
   * @param providerId - The provider of the account.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const ACC = await ACCOUNT_REPO
   *   .findByProviderAndAccountId(PROVIDER_ID, ACCOUNT_ID);
   */
  findByProviderAndAccountId(
    providerId: string,
    accountId: string
  ): Promise<Account | null>

  /**
   * @summary
   * Retrieves all accounts belonging to the provided user.
   *
   * @remarks
   * Returns an empty array when no accounts match.
   *
   * @param userId - The id of the user the accounts belong to.
   *
   * @returns The matching entries.
   *
   * @example
   * const ACCTS = await ACCOUNT_REPO.findAllByUserId(USER_ID);
   */
  findAllByUserId(userId: EntityId): Promise<Account[]>

  /**
   * @summary
   * Retrieves all accounts belonging to the provided user ids.
   *
   * @remarks
   * Returns an empty array when no accounts match.
   *
   * @param userIds - The ids of the users the accounts
   *                  belong to.
   *
   * @returns The matching entries.
   *
   * @example
   * const ACCTS = await ACCOUNT_REPO
   *   .findAllByUserIds(USER_IDS);
   */
  findAllByUserIds(userIds: EntityId[]): Promise<Account[]>

  /**
   * @summary
   * Persists the provided account.
   *
   * @remarks
   * Inserts a new record when the account has no id; otherwise
   * updates the existing record.
   *
   * @param account - The account to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const ACC = await ACCOUNT_REPO.save(NEW_ACC);
   */
  save(account: Account): Promise<Account>

  /**
   * @summary
   * Removes the account with the provided id.
   *
   * @remarks
   * Resolves when the account is removed.
   *
   * @param id - The unique identifier of the account.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await ACCOUNT_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>
}
