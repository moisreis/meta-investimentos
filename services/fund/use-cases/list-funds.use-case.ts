/**
 * @summary
 * Executes the List Funds use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IFund } from "@domain/fund/interfaces/fund.interface"
import type { FundResponseDTO } from "../dto/fund-response.dto"
import { toResponseDTO } from "../mappers/fund.mapper"

export interface ListFundsInput {
  limit?: number
  offset?: number
}

/**
 * @summary
 * Lists all registered `Fund` entries.
 *
 * @remarks
 * Supports optional pagination through limit and offset.
 *
 * @example
 * const FUNDS = await LIST_FUNDS_USE_CASE.execute({});
 */
export class ListFundsUseCase {
  constructor(private fundRepository: IFund) {}

  /**
   * @summary
   * Fetches all funds, optionally paginated.
   *
   * @remarks
   * Supports optional pagination through limit and offset.
   *
   * @param input - Pagination options.
   *
   * @returns The matching funds.
   *
   * @example
   * const FUNDS = await LIST_FUNDS_USE_CASE.execute({});
   */
  async execute(
    input: ListFundsInput
  ): Promise<FundResponseDTO[]> {
    const FUNDS = await this.fundRepository.findAll({
      limit: input.limit,
      offset: input.offset,
    })
    return FUNDS.map(toResponseDTO)
  }
}
