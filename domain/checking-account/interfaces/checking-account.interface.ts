/**
 * @summary
 * Defines the Checking Account contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { CheckingAccount } from "@domain/checking-account/entities/checking-account.entity"
import type { EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `CheckingAccount`.
 *
 * @remarks
 * An `ICheckingAccount` persists, retrieves, and removes
 * checking accounts. Supports lookup by id, bank account id, and
 * date.
 *
 * @example
 * const CA = await CHECKING_REPO.findById(ID);
 */
export interface ICheckingAccount {
  /**
   * @summary
   * Retrieves the checking account with the provided id.
   *
   * @remarks
   * Returns null when no checking account matches.
   *
   * @param id - The unique identifier of the checking account.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const CA = await CHECKING_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<CheckingAccount | null>

  /**
   * @summary
   * Retrieves all checking accounts.
   *
   * @remarks
   * Supports optional pagination through limit and offset. Ordered
   * by date descending.
   *
   * @param options - Optional pagination parameters.
   *
   * @returns The matching entries.
   *
   * @example
   * const CAS = await CHECKING_REPO.findAll();
   */
  findAll(options?: {
    limit?: number
    offset?: number
  }): Promise<CheckingAccount[]>

  /**
   * @summary
   * Retrieves all checking accounts with the provided ids.
   *
   * @remarks
   * Returns an empty array when no ids match.
   *
   * @param ids - The ids of the checking accounts.
   *
   * @returns The matching entries.
   *
   * @example
   * const CAS = await CHECKING_REPO.findAllByIds(IDS);
   */
  findAllByIds(ids: EntityId[]): Promise<CheckingAccount[]>

  /**
   * @summary
   * Retrieves all checking accounts of the bank account.
   *
   * @remarks
   * Returns an empty array when no checking accounts match.
   *
   * @param bankAccountId - The id of the bank account.
   *
   * @returns The matching entries.
   *
   * @example
   * const CAS = await CHECKING_REPO
   *   .findAllByBankAccountId(BA_ID);
   */
  findAllByBankAccountId(
    bankAccountId: EntityId
  ): Promise<CheckingAccount[]>

  /**
   * @summary
   * Retrieves the checking account of the bank on a date.
   *
   * @remarks
   * Returns null when no checking account matches.
   *
   * @param bankAccountId - The id of the bank account.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const CA = await CHECKING_REPO
   *   .findByBankAccountIdAndDate(BA_ID, DATE);
   */
  findByBankAccountIdAndDate(
    bankAccountId: EntityId,
    date: Date
  ): Promise<CheckingAccount | null>

  /**
   * @summary
   * Retrieves all checking accounts of the given bank accounts.
   *
   * @remarks
   * Returns an empty array when no checking accounts match.
   *
   * @param bankAccountIds - The ids of the bank accounts.
   *
   * @returns The matching entries.
   *
   * @example
   * const CAS = await CHECKING_REPO
   *   .findAllByBankAccountIds(BA_IDS);
   */
  findAllByBankAccountIds(
    bankAccountIds: EntityId[]
  ): Promise<CheckingAccount[]>

  /**
   * @summary
   * Retrieves checking accounts in the provided date range.
   *
   * @remarks
   * Returns an empty array when no checking accounts match.
   *
   * @param bankAccountIds - The ids of the bank accounts.
   *
   * @returns The matching entries.
   *
   * @example
   * const CAS = await CHECKING_REPO
   *   .findAllByBankAccountIdsInPeriod(
   *     BA_IDS, START_DATE, END_DATE,
   *   );
   */
  findAllByBankAccountIdsInPeriod(
    bankAccountIds: EntityId[],
    startDate: Date,
    endDate: Date
  ): Promise<CheckingAccount[]>

  /**
   * @summary
   * Persists the provided checking account.
   *
   * @remarks
   * Inserts a new record when the checking account has no id;
   * otherwise updates the existing record.
   *
   * @param checkingAccount - The checking account to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const CA = await CHECKING_REPO.save(NEW_CA);
   */
  save(
    checkingAccount: CheckingAccount
  ): Promise<CheckingAccount>

  /**
   * @summary
   * Removes the checking account with the provided id.
   *
   * @remarks
   * Resolves when the checking account is removed.
   *
   * @param id - The unique identifier of the checking account.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await CHECKING_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>

  /**
   * @summary
   * Removes the checking accounts with the provided ids.
   *
   * @remarks
   * Resolves when the checking accounts are removed.
   *
   * @param ids - The unique identifiers of the entries.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await CHECKING_REPO.deleteByIds(IDS);
   */
  deleteByIds(ids: EntityId[]): Promise<void>
}
