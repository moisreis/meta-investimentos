/**
 * @summary
 * Executes the List Banks use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IBank } from "@domain/bank/interfaces/bank.interface"
import type { BankResponseDTO } from "../dto/bank-response.dto"
import { toResponseDTO } from "../mappers/bank.mapper"

export interface ListBanksInput {
  limit?: number
  offset?: number
}

/**
 * @summary
 * Lists all registered `Bank` entries.
 *
 * @remarks
 * Supports optional pagination through limit and offset.
 *
 * @example
 * const BANKS = await LIST_BANKS_USE_CASE.execute({});
 */
export class ListBanksUseCase {
  constructor(private bankRepository: IBank) {}

  /**
   * @summary
   * Fetches all banks, optionally paginated.
   *
   * @remarks
   * Supports optional pagination through limit and offset.
   *
   * @param input - Pagination options.
   *
   * @returns The matching banks.
   *
   * @example
   * const BANKS = await LIST_BANKS_USE_CASE.execute({});
   */
  async execute(
    input: ListBanksInput
  ): Promise<BankResponseDTO[]> {
    const BANKS = await this.bankRepository.findAll({
      limit: input.limit,
      offset: input.offset,
    })
    return BANKS.map(toResponseDTO)
  }
}
