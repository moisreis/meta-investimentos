/**
 * @summary
 * Executes the Delete Portfolio Performance use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IPortfolioPerformance } from "@domain/portfolio-performance/interfaces/portfolio-performance.interface"
import { NotFoundError } from "@errors/not-found.error"
import { EntityId } from "@/value-objects"

export interface DeletePortfolioPerformanceInput {
  performanceId: string
}

/**
 * @summary
 * Deletes an existing `PortfolioPerformance`.
 *
 * @remarks
 * Fetches the performance and removes it when it exists. Throws
 * **NotFoundError** when no performance matches the provided id.
 *
 * @example
 * await DELETE_PORTFOLIO_PERFORMANCE_USE_CASE.execute({
 *   performanceId: "performance-1",
 * });
 */
export class DeletePortfolioPerformanceUseCase {
  constructor(
    private portfolioPerformanceRepository: IPortfolioPerformance
  ) {}

  /**
   * @summary
   * Deletes the portfolio performance with the provided id.
   *
   * @remarks
   * Fetches the performance and removes it when it exists. Throws
   * **NotFoundError** when no performance matches the provided id.
   *
   * @param input - Payload with the target performance id.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await DELETE_PORTFOLIO_PERFORMANCE_USE_CASE.execute({
   *   performanceId: "performance-1",
   * });
   */
  async execute(
    input: DeletePortfolioPerformanceInput
  ): Promise<void> {
    const ID = EntityId.create(input.performanceId)
    const PERFORMANCE =
      await this.portfolioPerformanceRepository.findById(ID)
    if (!PERFORMANCE) {
      throw new NotFoundError(
        "`PortfolioPerformance` not found."
      )
    }
    await this.portfolioPerformanceRepository.delete(ID)
  }
}
