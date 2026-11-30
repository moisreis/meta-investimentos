/**
 * @summary
 * Executes the List Portfolios use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IPortfolio } from "@domain/portfolio/interfaces/portfolio.interface"
import { EntityId } from "@/value-objects"
import type { PortfolioResponseDTO } from "../dto/portfolio-response.dto"
import { toResponseDTO } from "../mappers/portfolio.mapper"

export interface ListPortfoliosInput {
  userId: string
}

/**
 * @summary
 * Lists all `Portfolio` entries of a user.
 *
 * @remarks
 * Uses the user id to scope the portfolio query.
 *
 * @example
 * const PORTFOLIOS = await LIST_PORTFOLIOS_USE_CASE.execute({
 *   userId: "user-1",
 * });
 */
export class ListPortfoliosUseCase {
  constructor(private portfolioRepository: IPortfolio) {}

  /**
   * @summary
   * Fetches all portfolios of the provided user.
   *
   * @remarks
   * Uses the user id to scope the portfolio query.
   *
   * @param input - Payload with the target user id.
   *
   * @returns The matching portfolios.
   *
   * @example
   * const PORTFOLIOS = await LIST_PORTFOLIOS_USE_CASE.execute({
   *   userId: "user-1",
   * });
   */
  async execute(
    input: ListPortfoliosInput
  ): Promise<PortfolioResponseDTO[]> {
    const USER_ID = EntityId.create(input.userId)
    const PORTFOLIOS =
      await this.portfolioRepository.findAllByUserId(USER_ID)
    return PORTFOLIOS.map((entity) => toResponseDTO(entity))
  }
}
