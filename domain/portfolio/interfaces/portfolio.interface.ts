/**
 * @summary
 * Defines the Portfolio contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Portfolio } from "@domain/portfolio/entities/portfolio.entity"
import type { EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `Portfolio` entities.
 *
 * @remarks
 * An `IPortfolio` persists, retrieves, and removes portfolios.
 * Supports lookup by id and user id.
 *
 * @example
 * const PTF = await PORTFOLIO_REPO.findById(ID);
 */
export interface IPortfolio {
  /**
   * @summary
   * Retrieves the portfolio with the provided id.
   *
   * @remarks
   * Returns null when no portfolio matches.
   *
   * @param id - The unique identifier of the portfolio.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const PTF = await PORTFOLIO_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<Portfolio | null>

  /**
   * @summary
   * Retrieves the portfolios with the provided ids.
   *
   * @remarks
   * Returns an empty array when no portfolios match.
   *
   * @param ids - The unique identifiers of the portfolios.
   *
   * @returns The matching entries.
   *
   * @example
   * const PTFS = await PORTFOLIO_REPO.findAllByIds(IDS);
   */
  findAllByIds(ids: EntityId[]): Promise<Portfolio[]>

  /**
   * @summary
   * Retrieves all portfolios belonging to the provided user.
   *
   * @remarks
   * Returns an empty array when no portfolios match.
   *
   * @param userId - The unique identifier of the user.
   *
   * @returns The matching entries.
   *
   * @example
   * const PTFS = await PORTFOLIO_REPO.findAllByUserId(USER_ID);
   */
  findAllByUserId(userId: EntityId): Promise<Portfolio[]>

  /**
   * @summary
   * Retrieves all portfolios, optionally paginated.
   *
   * @remarks
   * Use limit and offset to paginate results.
   *
   * @param options - The pagination options.
   *
   * @returns The matching entries.
   *
   * @example
   * const PTFS = await PORTFOLIO_REPO.findAll();
   */
  findAll(options?: {
    limit?: number
    offset?: number
  }): Promise<Portfolio[]>

  /**
   * @summary
   * Persists the provided portfolio.
   *
   * @remarks
   * Inserts a new record when the portfolio has no id; otherwise
   * updates the existing record.
   *
   * @param portfolio - The portfolio to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const PTF = await PORTFOLIO_REPO.save(NEW_PTF);
   */
  save(portfolio: Portfolio): Promise<Portfolio>

  /**
   * @summary
   * Removes the portfolio with the provided id.
   *
   * @remarks
   * Resolves when the portfolio is removed.
   *
   * @param id - The unique identifier of the portfolio.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await PORTFOLIO_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>

  /**
   * @summary
   * Removes the portfolios with the provided ids.
   *
   * @remarks
   * Resolves when the portfolios are removed.
   *
   * @param ids - The unique identifiers of the portfolios.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await PORTFOLIO_REPO.deleteByIds(IDS);
   */
  deleteByIds(ids: EntityId[]): Promise<void>
}
