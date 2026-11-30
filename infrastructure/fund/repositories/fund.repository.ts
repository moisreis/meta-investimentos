/**
 * @summary
 * Implements the Fund repository.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { asc, eq, inArray, sql } from "drizzle-orm"
import type {
  PgAsyncDatabase,
  PgQueryResultHKT,
} from "drizzle-orm/pg-core"

import { Fund } from "@domain/fund/entities/fund.entity"
import type {
  CategoryRowCount,
  IFund,
} from "@domain/fund/interfaces/fund.interface"
import { CNPJ, EntityId } from "@/value-objects"
import {
  ToDomain,
  ToInsert,
  ToUpdate,
} from "../mappers/fund.mapper"
import { fund } from "@db-schemas/fund.schema"
import { NotFoundError } from "@errors/not-found.error"

export type DbClient = PgAsyncDatabase<PgQueryResultHKT>

/**
 * @summary
 * Implements the fund persistence contract.
 *
 * @remarks
 * Maps `fund` rows to `Fund` entities and back. Lookups rely on
 * the primary key, the **CNPJ** unique constraint, and the
 * indexes on bank, benchmark, norm, and category.
 *
 * @example
 * const REPO = new FundRepository(DB_CLIENT);
 */
export class FundRepository implements IFund {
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
   * const REPO = new FundRepository(DB_CLIENT);
   */
  constructor(db: DbClient) {
    this.db = db
  }

  /**
   * @summary
   * Retrieves the fund with the provided id.
   *
   * @remarks
   * Returns null when no row matches the id.
   *
   * @param id - The unique identifier of the fund.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const FUND = await FUND_REPO.findById(ID);
   */
  async findById(id: EntityId): Promise<Fund | null> {
    const [ROW] = await this.db
      .select()
      .from(fund)
      .where(eq(fund.id, id))
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Retrieves all funds with any of the provided ids.
   *
   * @remarks
   * Batched lookup avoids an N+1 query pattern. Returns an empty
   * array when no ids match.
   *
   * @param ids - The ids of the funds to retrieve.
   *
   * @returns The matching entities.
   *
   * @example
   * const FUNDS = await FUND_REPO.findAllByIds(IDS);
   */
  async findAllByIds(ids: EntityId[]): Promise<Fund[]> {
    if (ids.length === 0) {
      return []
    }

    const ROWS = await this.db
      .select()
      .from(fund)
      .where(inArray(fund.id, ids))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves the fund with the provided **CNPJ**.
   *
   * @remarks
   * Returns null when no row matches the **CNPJ**.
   *
   * @param cnpj - The unique **CNPJ** of the fund.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const FUND = await FUND_REPO.findByCnpj(
   *   "12345678000199",
   * );
   */
  async findByCnpj(cnpj: CNPJ): Promise<Fund | null> {
    const [ROW] = await this.db
      .select()
      .from(fund)
      .where(eq(fund.cnpj, cnpj.value))
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Retrieves all funds, optionally paginated.
   *
   * @remarks
   * Results are sorted by `name` ascending. Every row is returned
   * unless `limit` is provided.
   *
   * @param options - Optional pagination parameters.
   *
   * @returns The matching entities.
   *
   * @example
   * const FUNDS = await FUND_REPO.findAll({
   *   limit: 10,
   *   offset: 0,
   * });
   */
  async findAll(options?: {
    limit?: number
    offset?: number
  }): Promise<Fund[]> {
    const QUERY = this.db
      .select()
      .from(fund)
      .orderBy(asc(fund.name))

    // Returns every row unless the caller asks for a
    // window. A paginated caller must always set limit,
    // because offset is only valid alongside it.
    const ROWS =
      options?.limit === undefined
        ? await QUERY
        : await QUERY.limit(options.limit).offset(
            options.offset ?? 0
          )

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves all funds issued by the provided bank id.
   *
   * @remarks
   * Returns an empty array when no rows match.
   *
   * @param bankId - The id of the bank.
   *
   * @returns The matching entities.
   *
   * @example
   * const FUNDS = await FUND_REPO
   *   .findAllByBankId(BANK_ID);
   */
  async findAllByBankId(bankId: EntityId): Promise<Fund[]> {
    const ROWS = await this.db
      .select()
      .from(fund)
      .where(eq(fund.bankId, bankId))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves all funds for the provided benchmark id.
   *
   * @remarks
   * Returns an empty array when no rows match.
   *
   * @param benchmarkId - The id of the benchmark.
   *
   * @returns The matching entities.
   *
   * @example
   * const FUNDS = await FUND_REPO
   *   .findAllByBenchmarkId(BENCH_ID);
   */
  async findAllByBenchmarkId(
    benchmarkId: EntityId
  ): Promise<Fund[]> {
    const ROWS = await this.db
      .select()
      .from(fund)
      .where(eq(fund.benchmarkId, benchmarkId))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves all funds bound to the provided norm id.
   *
   * @remarks
   * Returns an empty array when no rows match.
   *
   * @param normId - The id of the norm.
   *
   * @returns The matching entities.
   *
   * @example
   * const FUNDS = await FUND_REPO
   *   .findAllByNormId(NORM_ID);
   */
  async findAllByNormId(normId: EntityId): Promise<Fund[]> {
    const ROWS = await this.db
      .select()
      .from(fund)
      .where(eq(fund.normId, normId))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves all funds for the provided category id.
   *
   * @remarks
   * Returns an empty array when no rows match.
   *
   * @param categoryId - The id of the category.
   *
   * @returns The matching entities.
   *
   * @example
   * const FUNDS = await FUND_REPO
   *   .findAllByCategoryId(CAT_ID);
   */
  async findAllByCategoryId(
    categoryId: EntityId
  ): Promise<Fund[]> {
    const ROWS = await this.db
      .select()
      .from(fund)
      .where(eq(fund.categoryId, categoryId))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Counts the fund rows linked to each provided category.
   *
   * @remarks
   * Runs a grouped query so no rows are hydrated. Returns an empty
   * array when the input is empty. Only categories that own at
   * least one fund appear in the result.
   *
   * @param categoryIds - The ids of the categories.
   *
   * @returns The count per category.
   *
   * @example
   * const COUNTS = await FUND_REPO
   *   .countByCategoryIds(IDS);
   */
  async countByCategoryIds(
    categoryIds: EntityId[]
  ): Promise<CategoryRowCount[]> {
    if (categoryIds.length === 0) {
      return []
    }

    const ROWS = await this.db
      .select({
        categoryId: fund.categoryId,
        count: sql<number>`count(*)::int`,
      })
      .from(fund)
      .where(inArray(fund.categoryId, categoryIds))
      .groupBy(fund.categoryId)
      .orderBy(fund.categoryId)

    return ROWS.flatMap((row) =>
      row.categoryId === null
        ? []
        : [
            {
              categoryId: EntityId.create(row.categoryId),
              count: row.count,
            },
          ]
    )
  }

  /**
   * @summary
   * Persists the provided fund.
   *
   * @remarks
   * Inserts a new row when the entity has no id. Updates the
   * existing row otherwise.
   *
   * @param persisted - The fund to persist.
   *
   * @returns The persisted entity.
   *
   * @example
   * const SAVED = await FUND_REPO.save(FUND);
   */
  async save(persisted: Fund): Promise<Fund> {
    if (persisted.id) {
      const [ROW] = await this.db
        .update(fund)
        .set(ToUpdate(persisted))
        .where(eq(fund.id, persisted.id))
        .returning()

      if (!ROW) {
        throw new NotFoundError(
          `Fund with id ${persisted.id} was not found.`
        )
      }

      return ToDomain(ROW)
    }

    const [ROW] = await this.db
      .insert(fund)
      .values(ToInsert(persisted))
      .returning()

    return ToDomain(ROW)
  }

  /**
   * @summary
   * Removes the fund with the provided id.
   *
   * @remarks
   * Resolves when the row is removed.
   *
   * @param id - The unique identifier of the fund.
   *
   * @example
   * await FUND_REPO.delete(ID);
   */
  async delete(id: EntityId): Promise<void> {
    await this.db.delete(fund).where(eq(fund.id, id))
  }

  /**
   * @summary
   * Removes the funds with the provided ids.
   *
   * @remarks
   * A batched delete avoids an N+1 query pattern. Resolves when
   * the rows are removed; a no-op for an empty input.
   *
   * @param ids - The ids of the funds to remove.
   *
   * @example
   * await FUND_REPO.deleteByIds(IDS);
   */
  async deleteByIds(ids: EntityId[]): Promise<void> {
    if (ids.length === 0) {
      return
    }

    await this.db.delete(fund).where(inArray(fund.id, ids))
  }
}
