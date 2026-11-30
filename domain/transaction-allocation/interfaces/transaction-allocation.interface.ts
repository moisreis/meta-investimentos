/**
 * @summary
 * Defines the Transaction Allocation contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { TransactionAllocation } from "@domain/transaction-allocation/entities/transaction-allocation.entity"
import type { EntityId, QuotaQuantity } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `TransactionAllocation`.
 *
 * @remarks
 * An `ITransactionAllocation` persists, retrieves, and removes
 * allocations. Supports lookup by id, application id, and
 * withdrawal id.
 *
 * @example
 * const TA = await ALLOC_REPO.findById(ID);
 */
export interface ITransactionAllocation {
  /**
   * @summary
   * Retrieves the allocation with the provided id.
   *
   * @remarks
   * Returns null when no allocation matches.
   *
   * @param id - The unique identifier of the allocation.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const TA = await ALLOC_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<TransactionAllocation | null>

  /**
   * @summary
   * Retrieves all allocations of the provided application.
   *
   * @remarks
   * Returns an empty array when no allocations match.
   *
   * @param applicationId - The identifier of the application.
   *
   * @returns The matching entries.
   *
   * @example
   * const TAS = await ALLOC_REPO
   *   .findAllByApplicationId(APP_ID);
   */
  findAllByApplicationId(
    applicationId: EntityId
  ): Promise<TransactionAllocation[]>

  /**
   * @summary
   * Retrieves all allocations of the provided applications.
   *
   * @remarks
   * Returns an empty array when no allocations match.
   *
   * @param applicationIds - The application identifiers.
   *
   * @returns The matching entries.
   *
   * @example
   * const TAS = await ALLOC_REPO
   *   .findAllByApplicationIds(APPLICATION_IDS);
   */
  findAllByApplicationIds(
    applicationIds: EntityId[]
  ): Promise<TransactionAllocation[]>

  /**
   * @summary
   * Retrieves all allocations of the provided withdrawal.
   *
   * @remarks
   * Returns an empty array when no allocations match.
   *
   * @param withdrawId - The unique identifier of the withdrawal.
   *
   * @returns The matching entries.
   *
   * @example
   * const TAS = await ALLOC_REPO
   *   .findAllByWithdrawalId(WD_ID);
   */
  findAllByWithdrawalId(
    withdrawId: EntityId
  ): Promise<TransactionAllocation[]>

  /**
   * @summary
   * Retrieves all allocations of the provided withdrawals.
   *
   * @remarks
   * Returns an empty array when no allocations match.
   *
   * @param withdrawIds - The withdrawal identifiers.
   *
   * @returns The matching entries.
   *
   * @example
   * const TAS = await ALLOC_REPO
   *   .findAllByWithdrawIds(WITHDRAW_IDS);
   */
  findAllByWithdrawIds(
    withdrawIds: EntityId[]
  ): Promise<TransactionAllocation[]>

  /**
   * @summary
   * Sums the quotas consumed by the provided application.
   *
   * @remarks
   * Uses a database aggregate. Returns null when the application
   * has no allocations.
   *
   * @param applicationId - The identifier of the application.
   *
   * @returns Summed quotas or `null`.
   *
   * @example
   * const TOTAL = await ALLOC_REPO
   *   .sumQuotasConsumedByApplicationId(APPLICATION_ID);
   */
  sumQuotasConsumedByApplicationId(
    applicationId: EntityId
  ): Promise<QuotaQuantity | null>

  /**
   * @summary
   * Persists the provided allocation.
   *
   * @remarks
   * Inserts a new record when the allocation has no id; otherwise
   * updates the existing record.
   *
   * @param transactionAllocation - The allocation to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const TA = await ALLOC_REPO.save(NEW_TA);
   */
  save(
    transactionAllocation: TransactionAllocation
  ): Promise<TransactionAllocation>

  /**
   * @summary
   * Removes the allocation with the provided id.
   *
   * @remarks
   * Resolves when the allocation is removed.
   *
   * @param id - The unique identifier of the allocation.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await ALLOC_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>
}
