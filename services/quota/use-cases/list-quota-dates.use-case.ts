/**
 * @summary
 * Executes the List Quota Dates use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IQuota } from "@domain/quota/interfaces/quota.interface"
import { EntityId } from "@/value-objects"

/**
 * @summary
 * Retrieves all quota dates for a fund.
 *
 * @remarks
 * Returns an array of dates (as strings in `yyyy-MM-dd` format)
 * that have quota entries for the fund. Returns an empty array
 * when the fund has no quotas.
 *
 * @example
 * const DATES = await LIST_QUOTA_DATES_USE_CASE.execute(
 *   "fund-1"
 * );
 */
export class ListQuotaDatesUseCase {
  constructor(private quotaRepository: IQuota) {}

  /**
   * @summary
   * Retrieves all quota dates for the provided fund.
   *
   * @remarks
   * Returns an array of dates (as strings in `yyyy-MM-dd` format)
   * that have quota entries for the fund. Returns an empty array
   * when the fund has no quotas.
   *
   * @param fundId - The unique identifier of the fund.
   *
   * @returns Array of date strings in `yyyy-MM-dd` format.
   *
   * @example
   * const DATES = await LIST_QUOTA_DATES_USE_CASE.execute(
   *   "fund-1"
   * );
   */
  async execute(fundId: string): Promise<string[]> {
    const ID = EntityId.create(fundId)
    return this.quotaRepository.findAllDatesByFundId(ID)
  }
}
