/**
 * @summary
 * Executes the Bulk Delete Portfolio Performances use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IPortfolioPerformance } from "@domain/portfolio-performance/interfaces/portfolio-performance.interface"
import { EntityId } from "@/value-objects"

export interface BulkDeletePortfolioPerformancesInput {
  portfolioPerformanceIds: string[]
}

/**
 * @summary
 * Deletes multiple `PortfolioPerformance` records.
 *
 * @remarks
 * Hydrates each performance by its id and removes the rows that
 * still exist. Rows that no longer exist are silently skipped.
 * The repository contract exposes single-row deletes, so each
 * removal runs through `delete(id)`.
 *
 * @example
 * await BULK_DELETE_PORTFOLIO_PERFORMANCES_USE_CASE.execute({
 *   portfolioPerformanceIds: ["perf-1", "perf-2"],
 * });
 */
export class BulkDeletePortfolioPerformancesUseCase {
  constructor(
    private performanceRepository: IPortfolioPerformance
  ) {}

  /**
   * @summary
   * Removes the performance snapshots with the provided ids.
   *
   * @remarks
   * Skips ids without a matching row. Returns early when the list
   * is empty.
   *
   * @param input - Payload with the target performance ids.
   *
   * @returns Resolves when the rows are removed.
   *
   * @example
   * await BULK_DELETE_PORTFOLIO_PERFORMANCES_USE_CASE.execute({
   *   portfolioPerformanceIds: ["perf-1", "perf-2"],
   * });
   */
  async execute(
    input: BulkDeletePortfolioPerformancesInput
  ): Promise<void> {
    if (input.portfolioPerformanceIds.length === 0) {
      return
    }

    for (const id of input.portfolioPerformanceIds) {
      const ENTITY_ID = EntityId.create(id)
      const PERFORMANCE =
        await this.performanceRepository.findById(ENTITY_ID)

      if (PERFORMANCE) {
        await this.performanceRepository.delete(ENTITY_ID)
      }
    }
  }
}
