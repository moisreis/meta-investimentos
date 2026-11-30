/**
 * @summary
 * Executes the List Portfolio Norms use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { INormsPortfolios } from "@domain/norms-portfolio/interfaces/norms-portfolios.interface"
import { EntityId } from "@/value-objects"
import type { NormPortfolioResponseDTO } from "../dto/norm-portfolio-response.dto"
import { toResponseDTO } from "../mappers/norms-portfolio.mapper"

export interface ListPortfolioNormsInput {
  portfolioId: string
}

/**
 * @summary
 * Lists the `Norm` relations of a portfolio.
 *
 * @remarks
 * Uses the portfolio id to scope the relation query.
 *
 * @example
 * const RELATIONS = await LIST_PORTFOLIO_NORMS_USE_CASE
 *   .execute({
 *     portfolioId: "portfolio-1",
 *   });
 */
export class ListPortfolioNormsUseCase {
  constructor(
    private normsPortfoliosRepository: INormsPortfolios
  ) {}

  /**
   * @summary
   * Fetches all relations of the provided portfolio.
   *
   * @remarks
   * Uses the portfolio id to scope the relation query.
   *
   * @param input - Payload with the target portfolio id.
   *
   * @returns The matching relations.
   *
   * @example
   * const RELATIONS = await LIST_PORTFOLIO_NORMS_USE_CASE
   *   .execute({
   *     portfolioId: "portfolio-1",
   *   });
   */
  async execute(
    input: ListPortfolioNormsInput
  ): Promise<NormPortfolioResponseDTO[]> {
    const PORTFOLIO_ID = EntityId.create(input.portfolioId)
    const RELATIONS =
      await this.normsPortfoliosRepository.findAllByPortfolioId(
        PORTFOLIO_ID
      )
    return RELATIONS.map(toResponseDTO)
  }
}
