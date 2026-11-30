/**
 * @summary
 * Executes the Bulk Delete Withdrawals use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IWithdrawal } from "@domain/withdrawal/interfaces/withdrawal.interface"
import { EntityId } from "@/value-objects"

export interface BulkDeleteWithdrawalsInput {
  withdrawalIds: string[]
}

/**
 * @summary
 * Deletes multiple `Withdrawal` records.
 *
 * @remarks
 * Hydrates each withdrawal by its id and removes the rows that
 * still exist. Rows that no longer exist are silently skipped.
 * The repository contract exposes single-row deletes, so each
 * removal runs through `delete(id)`.
 *
 * @example
 * await BULK_DELETE_WITHDRAWALS_USE_CASE.execute({
 *   withdrawalIds: ["withdrawal-1", "withdrawal-2"],
 * });
 */
export class BulkDeleteWithdrawalsUseCase {
  constructor(private withdrawalRepository: IWithdrawal) {}

  /**
   * @summary
   * Removes the withdrawals with the provided ids.
   *
   * @remarks
   * Skips ids without a matching row. Returns early when the list
   * is empty.
   *
   * @param input - Payload with the target withdrawal ids.
   *
   * @returns Resolves when the rows are removed.
   *
   * @example
   * await BULK_DELETE_WITHDRAWALS_USE_CASE.execute({
   *   withdrawalIds: ["withdrawal-1", "withdrawal-2"],
   * });
   */
  async execute(
    input: BulkDeleteWithdrawalsInput
  ): Promise<void> {
    if (input.withdrawalIds.length === 0) {
      return
    }

    for (const id of input.withdrawalIds) {
      const ENTITY_ID = EntityId.create(id)
      const WITHDRAWAL =
        await this.withdrawalRepository.findById(ENTITY_ID)

      if (WITHDRAWAL) {
        await this.withdrawalRepository.delete(ENTITY_ID)
      }
    }
  }
}
