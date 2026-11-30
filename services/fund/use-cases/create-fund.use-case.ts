/**
 * @summary
 * Executes the Create Fund use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Fund } from "@domain/fund/entities/fund.entity"
import { IFund } from "@domain/fund/interfaces/fund.interface"
import type { FundResponseDTO } from "../dto/fund-response.dto"
import {
  toCreateFundProps,
  toResponseDTO,
} from "../mappers/fund.mapper"

export interface CreateFundInput {
  cnpj: string
  name: string
  administrationFee?: string | null
  performanceFee?: string | null
  bankId: string
  benchmarkId?: string | null
  normId?: string | null
  categoryId?: string | null
}

/**
 * @summary
 * Creates a new `Fund` and persists it.
 *
 * @remarks
 * Builds entity props through the create mapper and saves the
 * fund with the fund repository.
 *
 * @example
 * const FUND = await CREATE_FUND_USE_CASE.execute({
 *   cnpj: "12.345.678/0001-90",
 *   name: "Fundo Multi Mercado",
 *   administrationFee: "1.5",
 *   performanceFee: "20",
 *   bankId: "bank-1",
 *   benchmarkId: "benchmark-1",
 *   categoryId: "category-1",
 * });
 */
export class CreateFundUseCase {
  constructor(private fundRepository: IFund) {}

  /**
   * @summary
   * Creates and persists a new fund.
   *
   * @remarks
   * Builds entity props through the create mapper and saves the
   * fund with the fund repository.
   *
   * @param input - The fund creation payload.
   *
   * @returns The persisted fund.
   *
   * @example
   * const FUND = await CREATE_FUND_USE_CASE.execute({
   *   cnpj: "12.345.678/0001-90",
   *   name: "Fundo Multi Mercado",
   *   administrationFee: "1.5",
   *   performanceFee: "20",
   *   bankId: "bank-1",
   *   benchmarkId: "benchmark-1",
   *   categoryId: "category-1",
   * });
   */
  async execute(
    input: CreateFundInput
  ): Promise<FundResponseDTO> {
    const PROPS = toCreateFundProps(input)
    const FUND = Fund.create(PROPS)
    const SAVED = await this.fundRepository.save(FUND)
    return toResponseDTO(SAVED)
  }
}
