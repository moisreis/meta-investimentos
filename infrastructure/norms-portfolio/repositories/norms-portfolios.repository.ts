/**
 * @summary
 * Implements the Norms Portfolios repository.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { and, eq, inArray } from "drizzle-orm"
import type {
  PgAsyncDatabase,
  PgQueryResultHKT,
} from "drizzle-orm/pg-core"

import { NormsPortfolios } from "@domain/norms-portfolio/entities/norms-portfolios.entity"
import type { INormsPortfolios } from "@domain/norms-portfolio/interfaces/norms-portfolios.interface"
import { EntityId } from "@/value-objects"
import {
  ToDomain,
  ToInsert,
} from "../mappers/norms-portfolios.mapper"
import { normsPortfolios } from "@db-schemas/norms-portfolios.schema"

export type DbClient = PgAsyncDatabase<PgQueryResultHKT>

/**
 * @summary
 * Implements the norms-portfolios persistence contract.
 *
 * @remarks
 * Maps `norms_portfolios` rows to `NormsPortfolios` entities and
 * back. The table has no surrogate id; the composite `(normId,
 * portfolioId)` primary key identifies each relation. Lookups
 * and mutations are keyed on that pair. There is no update
 * mapper; only `toEntity` and `toValues` are used. Percentage
 * columns are stored as `numeric` and hydrated into
 * `SignedPercentage` value objects.
 *
 * @example
 * const NORMS_REPO = new NormsPortfoliosRepository(
 *   DB_CLIENT,
 * );
 */
export class NormsPortfoliosRepository implements INormsPortfolios {
  private readonly db: DbClient

  /**
   * @summary
   * Binds the repository to a database client.
   *
   * @remarks
   * The client runs every query issued by the repository.
   *
   * @param db - The **Drizzle** database client.
   *
   * @example
   * const NORMS_REPO = new NormsPortfoliosRepository(
   *   DB_CLIENT,
   * );
   */
  constructor(db: DbClient) {
    this.db = db
  }

  /**
   * @summary
   * Retrieves the relation for the provided ids.
   *
   * @remarks
   * Returns null when no row matches the pair.
   *
   * @param normId - The norm identifier.
   * @param portfolioId - The portfolio identifier.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const REL = await NORMS_REPO
   *   .findByNormIdAndPortfolioId(NORM_ID, PORT_ID);
   */
  async findByNormIdAndPortfolioId(
    normId: EntityId,
    portfolioId: EntityId
  ): Promise<NormsPortfolios | null> {
    const [ROW] = await this.db
      .select()
      .from(normsPortfolios)
      .where(
        and(
          eq(normsPortfolios.normId, normId),
          eq(normsPortfolios.portfolioId, portfolioId)
        )
      )
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Retrieves all relations for the provided portfolio id.
   *
   * @remarks
   * Returns an empty array when no rows match.
   *
   * @param portfolioId - The portfolio to filter by.
   *
   * @returns The matching relations.
   *
   * @example
   * const RELS = await NORMS_REPO
   *   .findAllByPortfolioId(PORT_ID);
   */
  async findAllByPortfolioId(
    portfolioId: EntityId
  ): Promise<NormsPortfolios[]> {
    const ROWS = await this.db
      .select()
      .from(normsPortfolios)
      .where(eq(normsPortfolios.portfolioId, portfolioId))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves all relations for the provided portfolio ids.
   *
   * @remarks
   * Batched lookup avoids an N+1 query pattern. Returns an empty
   * array when the input is empty.
   *
   * @param portfolioIds - The ids of the portfolios.
   *
   * @returns The matching relations.
   *
   * @example
   * const RELS = await NORMS_REPO
   *   .findAllByPortfolioIds(PORT_IDS);
   */
  async findAllByPortfolioIds(
    portfolioIds: EntityId[]
  ): Promise<NormsPortfolios[]> {
    if (portfolioIds.length === 0) {
      return []
    }

    const ROWS = await this.db
      .select()
      .from(normsPortfolios)
      .where(inArray(normsPortfolios.portfolioId, portfolioIds))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves all relations for the provided norm id.
   *
   * @remarks
   * Returns an empty array when no rows match.
   *
   * @param normId - The norm to filter by.
   *
   * @returns The matching relations.
   *
   * @example
   * const RELS = await NORMS_REPO
   *   .findAllByNormId(NORM_ID);
   */
  async findAllByNormId(
    normId: EntityId
  ): Promise<NormsPortfolios[]> {
    const ROWS = await this.db
      .select()
      .from(normsPortfolios)
      .where(eq(normsPortfolios.normId, normId))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Upserts the provided norms-portfolios relation.
   *
   * @remarks
   * The composite `(normId, portfolioId)` key carries identity. An
   * existing pair is updated in place via `onConflictDoUpdate`;
   * otherwise a new relation is inserted.
   *
   * @param persisted - The relation to persist.
   *
   * @returns The persisted entity.
   *
   * @example
   * const SAVED = await NORMS_REPO.save(RELATION);
   */
  async save(
    persisted: NormsPortfolios
  ): Promise<NormsPortfolios> {
    const [ROW] = await this.db
      .insert(normsPortfolios)
      .values(ToInsert(persisted))
      .onConflictDoUpdate({
        target: [
          normsPortfolios.normId,
          normsPortfolios.portfolioId,
        ],
        set: {
          minAllocation:
            persisted.minAllocation.value.toString(),
          maxAllocation:
            persisted.maxAllocation.value.toString(),
          targetAllocation:
            persisted.targetAllocation.value.toString(),
        },
      })
      .returning()

    return ToDomain(ROW)
  }

  /**
   * @summary
   * Removes the relation for the provided ids.
   *
   * @remarks
   * Resolves when the row is removed.
   *
   * @param normId - The norm identifier.
   * @param portfolioId - The portfolio identifier.
   *
   * @example
   * await NORMS_REPO.delete(NORM_ID, PORT_ID);
   */
  async delete(
    normId: EntityId,
    portfolioId: EntityId
  ): Promise<void> {
    await this.db
      .delete(normsPortfolios)
      .where(
        and(
          eq(normsPortfolios.normId, normId),
          eq(normsPortfolios.portfolioId, portfolioId)
        )
      )
  }
}
