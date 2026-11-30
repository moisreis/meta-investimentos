/**
 * @summary
 * Executes the List All Quotas use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IQuota } from "@domain/quota/interfaces/quota.interface"
import { EntityId } from "@/value-objects"
import type { QuotaResponseDTO } from "../dto/quota-response.dto"
import { toResponseDTO } from "../mappers/quota.mapper"

export interface ListAllQuotasInput {
  fundIds: string[]
}

/**
 * @summary
 * Lists all `Quota` entries across the provided funds.
 *
 * @remarks
 * Maps the fund ids into entity ids, short-circuits when no fund
 * is provided, and delegates the query to the quota repository
 * bulk lookup by fund ids.
 *
 * @example
 * const QUOTAS = await LIST_ALL_QUOTAS_USE_CASE.execute({
 *   fundIds: ["fund-1", "fund-2"],
 * });
 */
export class ListAllQuotasUseCase {
  constructor(private quotaRepository: IQuota) {}

  /**
   * @summary
   * Fetches all quotas of the provided funds.
   *
   * @remarks
   * Returns an empty array when the fund id list is empty.
   *
   * @param input - Payload with the target fund ids.
   *
   * @returns The matching quotas.
   *
   * @example
   * const QUOTAS = await LIST_ALL_QUOTAS_USE_CASE.execute({
   *   fundIds: ["fund-1"],
   * });
   */
  async execute(
    input: ListAllQuotasInput
  ): Promise<QuotaResponseDTO[]> {
    if (input.fundIds.length === 0) return []

    const FUND_IDS = input.fundIds.map((fundId) =>
      EntityId.create(fundId)
    )

    const QUOTAS =
      await this.quotaRepository.findAllByFundIds(FUND_IDS)

    return QUOTAS.map(toResponseDTO)
  }
}
