/**
 * @summary
 * Defines the Portfolio Performance contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { PortfolioPerformance } from "@domain/portfolio-performance/entities/portfolio-performance.entity"
import type { EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `PortfolioPerformance`.
 *
 * @remarks
 * An `IPortfolioPerformance` persists, retrieves, and removes
 * performances. Supports lookup by id, portfolio id, date, and
 * the latest entry of a portfolio.
 *
 * @example
 * const PERF = await PERF_REPO.findById(ID);
 */
export interface IPortfolioPerformance {
  /**
   * @summary
   * Retrieves the performance with the provided id.
   *
   * @remarks
   * Returns null when no performance matches.
   *
   * @param id - The unique identifier of the performance.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const PERF = await PERF_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<PortfolioPerformance | null>

  /**
   * @summary
   * Retrieves all performances of the provided portfolio.
   *
   * @remarks
   * Returns an empty array when no performances match.
   *
   * @param portfolioId - The unique identifier of the portfolio.
   *
   * @returns The matching entries.
   *
   * @example
   * const PERFS = await PERF_REPO.findAllByPortfolioId(PF_ID);
   */
  findAllByPortfolioId(
    portfolioId: EntityId
  ): Promise<PortfolioPerformance[]>

  /**
   * @summary
   * Retrieves all performances of the provided portfolios.
   *
   * @remarks
   * Returns an empty array when no performances match.
   *
   * @param portfolioIds - The identifiers of the portfolios.
   *
   * @returns The matching entries.
   *
   * @example
   * const PERFS = await PERF_REPO
   *   .findAllByPortfolioIds(PORTFOLIO_IDS);
   */
  findAllByPortfolioIds(
    portfolioIds: EntityId[]
  ): Promise<PortfolioPerformance[]>

  /**
   * @summary
   * Retrieves the portfolio's performance on a date.
   *
   * @remarks
   * Returns null when no performance matches.
   *
   * @param portfolioId - The unique identifier of the portfolio.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const PERF = await PERF_REPO
   *   .findByPortfolioIdAndDate(PF_ID, DATE);
   */
  findByPortfolioIdAndDate(
    portfolioId: EntityId,
    date: Date
  ): Promise<PortfolioPerformance | null>

  /**
   * @summary
   * Retrieves the latest performance of the portfolio.
   *
   * @remarks
   * Returns null when the portfolio has no performance.
   *
   * @param portfolioId - The unique identifier of the portfolio.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const PERF = await PERF_REPO
   *   .findLatestByPortfolioId(PF_ID, TARGET_DATE);
   */
  findLatestByPortfolioId(
    portfolioId: EntityId,
    before: Date
  ): Promise<PortfolioPerformance | null>

  /**
   * @summary
   * Retrieves the latest performance of each provided portfolio.
   *
   * @remarks
   * Returns an empty array when a portfolio has no performance.
   * Only the latest entry of each portfolio is returned.
   *
   * @param portfolioIds - The identifiers of the portfolios.
   *
   * @returns The latest snapshots.
   *
   * @example
   * const PERFS = await PERF_REPO
   *   .findLatestByPortfolioIds(PORTFOLIO_IDS);
   */
  findLatestByPortfolioIds(
    portfolioIds: EntityId[]
  ): Promise<PortfolioPerformance[]>

  /**
   * @summary
   * Retrieves the latest snapshot of each portfolio within a date
   * range.
   *
   * @remarks
   * Returns an empty array when no performance matches the range
   * or the portfolios. Only the latest entry of each portfolio
   * inside `[from, to]` is returned.
   *
   * @param portfolioIds - The identifiers of the portfolios.
   *
   * @returns The latest snapshots in the range.
   *
   * @example
   * const PERFS = await PERF_REPO
   *   .findLatestByPortfolioIdsInRange(PF_IDS, FROM, TO);
   */
  findLatestByPortfolioIdsInRange(
    portfolioIds: EntityId[],
    from: Date,
    to: Date
  ): Promise<PortfolioPerformance[]>

  /**
   * @summary
   * Retrieves the distinct snapshot dates of the portfolios.
   *
   * @remarks
   * Returns an empty array when no performance matches. Every date
   * is unique and ordered ascending.
   *
   * @param portfolioIds - The identifiers of the portfolios.
   *
   * @returns The distinct snapshot dates.
   *
   * @example
   * const DATES = await PERF_REPO
   *   .findDistinctDatesByPortfolioIds(PF_IDS);
   */
  findDistinctDatesByPortfolioIds(
    portfolioIds: EntityId[]
  ): Promise<Date[]>

  /**
   * @summary
   * Persists the provided performance.
   *
   * @remarks
   * Inserts a new record when the performance has no id; otherwise
   * updates the existing record.
   *
   * @param portfolioPerformance - The performance to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const PERF = await PERF_REPO.save(NEW_PERF);
   */
  save(
    portfolioPerformance: PortfolioPerformance
  ): Promise<PortfolioPerformance>

  /**
   * @summary
   * Removes the performance with the provided id.
   *
   * @remarks
   * Resolves when the performance is removed.
   *
   * @param id - The unique identifier of the performance.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await PERF_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>
}
