/**
 * @summary
 * Defines the Bank contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Bank } from "@domain/bank/entities/bank.entity"
import type { EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `Bank` entities.
 *
 * @remarks
 * An `IBank` persists, retrieves, and removes banks. Supports
 * lookup by id and code.
 *
 * @example
 * const BANK = await BANK_REPO.findById(ID);
 */
export interface IBank {
  /**
   * @summary
   * Retrieves the bank with the provided id.
   *
   * @remarks
   * Returns null when no bank matches.
   *
   * @param id - The unique identifier of the bank.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const BANK = await BANK_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<Bank | null>

  /**
   * @summary
   * Retrieves the bank with the provided code.
   *
   * @remarks
   * Returns null when no bank matches.
   *
   * @param code - The code of the bank.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const BANK = await BANK_REPO.findByCode(CODE);
   */
  findByCode(code: string): Promise<Bank | null>

  /**
   * @summary
   * Retrieves all banks, optionally paginated.
   *
   * @remarks
   * Use limit and offset to paginate results.
   *
   * @param options - The pagination options.
   *
   * @returns The matching entries.
   *
   * @example
   * const BANKS = await BANK_REPO.findAll();
   */
  findAll(options?: {
    limit?: number
    offset?: number
  }): Promise<Bank[]>

  /**
   * @summary
   * Retrieves all banks with the provided ids.
   *
   * @remarks
   * Returns an empty array when no banks match.
   *
   * @param ids - The unique identifiers of the banks.
   *
   * @returns The matching entries.
   *
   * @example
   * const BANKS = await BANK_REPO.findAllByIds(IDS);
   */
  findAllByIds(ids: EntityId[]): Promise<Bank[]>

  /**
   * @summary
   * Persists the provided bank.
   *
   * @remarks
   * Inserts a new record when the bank has no id; otherwise
   * updates the existing record.
   *
   * @param bank - The bank to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const BANK = await BANK_REPO.save(NEW_BANK);
   */
  save(bank: Bank): Promise<Bank>

  /**
   * @summary
   * Removes the bank with the provided id.
   *
   * @remarks
   * Resolves when the bank is removed.
   *
   * @param id - The unique identifier of the bank.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await BANK_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>

  /**
   * @summary
   * Removes the banks with the provided ids.
   *
   * @remarks
   * Resolves when the banks are removed. A no-op for an empty id
   * list.
   *
   * @param ids - The unique identifiers of the banks.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await BANK_REPO.deleteByIds(IDS);
   */
  deleteByIds(ids: EntityId[]): Promise<void>
}
