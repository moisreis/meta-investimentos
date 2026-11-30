/**
 * @summary
 * Defines the Norms Portfolios contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { NormsPortfolios } from "@domain/norms-portfolio/entities/norms-portfolios.entity"
import type { EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the `NormsPortfolios` repository contract.
 *
 * @remarks
 * An `INormsPortfolios` persists, retrieves, and removes
 * relations. No id column exists, so lookups and mutations use
 * the composite `(normId, portfolioId)` pair.
 *
 * @example
 * const REL = await NP_REPO
 *   .findByNormIdAndPortfolioId(NORM_ID, PF_ID);
 */
export interface INormsPortfolios {
  /**
   * @summary
   * Retrieves the relation between the provided ids.
   *
   * @remarks
   * Returns null when no relation matches.
   *
   * @param normId - The unique identifier of the norm.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const REL = await NP_REPO
   *   .findByNormIdAndPortfolioId(NORM_ID, PF_ID);
   */
  findByNormIdAndPortfolioId(
    normId: EntityId,
    portfolioId: EntityId
  ): Promise<NormsPortfolios | null>

  /**
   * @summary
   * Retrieves all relations of the provided portfolio.
   *
   * @remarks
   * Returns an empty array when no relations match.
   *
   * @param portfolioId - The unique identifier of the portfolio.
   *
   * @returns The matching entries.
   *
   * @example
   * const RELS = await NP_REPO.findAllByPortfolioId(PF_ID);
   */
  findAllByPortfolioId(
    portfolioId: EntityId
  ): Promise<NormsPortfolios[]>

  /**
   * @summary
   * Retrieves all relations of the provided portfolios.
   *
   * @remarks
   * Returns an empty array when no relations match.
   *
   * @param portfolioIds - The identifiers of the portfolios.
   *
   * @returns The matching entries.
   *
   * @example
   * const RELS = await NP_REPO
   *   .findAllByPortfolioIds(PORTFOLIO_IDS);
   */
  findAllByPortfolioIds(
    portfolioIds: EntityId[]
  ): Promise<NormsPortfolios[]>

  /**
   * @summary
   * Retrieves all relations of the provided norm.
   *
   * @remarks
   * Returns an empty array when no relations match.
   *
   * @param normId - The unique identifier of the norm.
   *
   * @returns The matching entries.
   *
   * @example
   * const RELS = await NP_REPO.findAllByNormId(NORM_ID);
   */
  findAllByNormId(normId: EntityId): Promise<NormsPortfolios[]>

  /**
   * @summary
   * Persists the provided relation.
   *
   * @remarks
   * Keyed on the composite `(normId, portfolioId)` pair. The
   * implementation inserts or updates the matching row.
   *
   * @param normsPortfolios - The relation to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const REL = await NP_REPO.save(NEW_REL);
   */
  save(
    normsPortfolios: NormsPortfolios
  ): Promise<NormsPortfolios>

  /**
   * @summary
   * Removes the relation between the provided ids.
   *
   * @remarks
   * Resolves when the relation is removed.
   *
   * @param normId - The unique identifier of the norm.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await NP_REPO.delete(NORM_ID, PF_ID);
   */
  delete(normId: EntityId, portfolioId: EntityId): Promise<void>
}
