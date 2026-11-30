/**
 * @summary
 * Defines the Withdrawal contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Withdrawal } from "@domain/withdrawal/entities/withdrawal.entity"
import type {
  EntityId,
  PositiveMoney,
  QuotaQuantity,
} from "@/value-objects"

/**
 * @summary
 * Aggregates withdrawals within a date range.
 *
 * @remarks
 * Carries the summed amount and quota values of the matching
 * withdrawals, or `null` when none match.
 *
 * @example
 * const TOTALS = { amount: null, quotas: null };
 */
export interface WithdrawalTotals {
  // The sum of amounts, or `null` when absent.
  amount: PositiveMoney | null

  // The sum of quotas, or `null` when absent.
  quotas: QuotaQuantity | null
}

/**
 * @summary
 * Defines the repository contract for `Withdrawal` entities.
 *
 * @remarks
 * An `IWithdrawal` persists, retrieves, and removes withdrawals.
 * Supports lookup by id, position id, and date period.
 *
 * @example
 * const WD = await WITHDRAWAL_REPO.findById(ID);
 */
export interface IWithdrawal {
  /**
   * @summary
   * Retrieves the withdrawal with the provided id.
   *
   * @remarks
   * Returns null when no withdrawal matches.
   *
   * @param id - The unique identifier of the withdrawal.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const WD = await WITHDRAWAL_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<Withdrawal | null>

  /**
   * @summary
   * Retrieves all withdrawals of the provided position.
   *
   * @remarks
   * Returns an empty array when no withdrawals match.
   *
   * @param positionId - The unique identifier of the position.
   *
   * @returns The matching entries.
   *
   * @example
   * const WDS = await WITHDRAWAL_REPO
   *   .findAllByPositionId(POS_ID);
   */
  findAllByPositionId(
    positionId: EntityId
  ): Promise<Withdrawal[]>

  /**
   * @summary
   * Retrieves the position's withdrawals in the period.
   *
   * @remarks
   * The period is inclusive of both dates. Returns an empty array
   * when no withdrawals match.
   *
   * @param positionId - The unique identifier of the position.
   *
   * @returns The matching entries.
   *
   * @example
   * const WDS = await WITHDRAWAL_REPO
   *   .findAllByPositionIdInPeriod(POS_ID, START, END);
   */
  findAllByPositionIdInPeriod(
    positionId: EntityId,
    startDate: Date,
    endDate: Date
  ): Promise<Withdrawal[]>

  /**
   * @summary
   * Retrieves the positions' withdrawals in the period.
   *
   * @remarks
   * The period is inclusive of both dates. Reversed withdrawals
   * are excluded. Returns an empty array when no active
   * withdrawals match.
   *
   * @param positionIds - The identifiers of the positions.
   *
   * @returns The matching entries.
   *
   * @example
   * const WDS = await WITHDRAWAL_REPO
   *   .findAllByPositionIdsInPeriod(POS_IDS, START, END);
   */
  findAllByPositionIdsInPeriod(
    positionIds: EntityId[],
    startDate: Date,
    endDate: Date
  ): Promise<Withdrawal[]>

  /**
   * @summary
   * Retrieves all withdrawals of the provided positions.
   *
   * @remarks
   * Returns an empty array when no withdrawals match or when the
   * input list is empty. Rows are ordered oldest-first so **FIFO**
   * consumption is deterministic.
   *
   * @param positionIds - The identifiers of the positions.
   *
   * @returns The matching entries.
   *
   * @example
   * const WDS = await WITHDRAWAL_REPO
   *   .findAllByPositionIds(POS_IDS);
   */
  findAllByPositionIds(
    positionIds: EntityId[]
  ): Promise<Withdrawal[]>

  /**
   * @summary
   * Sums withdrawal amounts and quotas within the period.
   *
   * @remarks
   * The period is inclusive of both dates. Returns null values
   * when no withdrawals match.
   *
   * @param positionId - The identifier of the position.
   *
   * @returns Summed totals or `null`.
   *
   * @example
   * const TOTALS = await WITHDRAWAL_REPO
   *   .sumByPositionIdInPeriod(POS_ID, START, END);
   */
  sumByPositionIdInPeriod(
    positionId: EntityId,
    startDate: Date,
    endDate: Date
  ): Promise<WithdrawalTotals>

  /**
   * @summary
   * Persists the provided withdrawal.
   *
   * @remarks
   * Inserts a new record when the withdrawal has no id; otherwise
   * updates the existing record.
   *
   * @param withdrawal - The withdrawal to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const WD = await WITHDRAWAL_REPO.save(NEW_WD);
   */
  save(withdrawal: Withdrawal): Promise<Withdrawal>

  /**
   * @summary
   * Removes the withdrawal with the provided id.
   *
   * @remarks
   * Resolves when the withdrawal is removed.
   *
   * @param id - The unique identifier of the withdrawal.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await WITHDRAWAL_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>
}
