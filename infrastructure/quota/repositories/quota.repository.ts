/**
 * @summary
 * Implements the Quota repository.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import {
  and,
  asc,
  desc,
  eq,
  gte,
  inArray,
  lte,
  or,
  sql,
} from "drizzle-orm"
import type {
  PgAsyncDatabase,
  PgQueryResultHKT,
} from "drizzle-orm/pg-core"

import { Quota } from "@domain/quota/entities/quota.entity"
import type {
  IQuota,
  UpsertQuota,
  UpsertQuotaResult,
} from "@domain/quota/interfaces/quota.interface"
import { EntityId } from "@/value-objects"
import {
  ToDomain,
  ToInsert,
  ToUpdate,
} from "../mappers/quota.mapper"
import { quota } from "@db-schemas/quota.schema"
import { NotFoundError } from "@errors/not-found.error"

export type DbClient = PgAsyncDatabase<PgQueryResultHKT>

/**
 * @summary
 * Implements the quota persistence contract.
 *
 * @remarks
 * Maps `quota` rows to entities and back. Lookups rely on the
 * primary key and the `(fund_id, date)` unique pair and the
 * matching composite index. The `price` column returns as a
 * string from **PostgreSQL** and hydrates into a `QuotaPrice`
 * value object.
 *
 * @example
 * const REPO = new QuotaRepository(DB_CLIENT);
 */
export class QuotaRepository implements IQuota {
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
   * const REPO = new QuotaRepository(DB_CLIENT);
   */
  constructor(db: DbClient) {
    this.db = db
  }

  /**
   * @summary
   * Retrieves the quota with the provided id.
   *
   * @remarks
   * Returns null when no row matches the id.
   *
   * @param id - The unique identifier of the quota.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const QUOTA = await QUOTA_REPO.findById(ID);
   */
  async findById(id: EntityId): Promise<Quota | null> {
    const [ROW] = await this.db
      .select()
      .from(quota)
      .where(eq(quota.id, id))
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Retrieves every quota of the provided fund id.
   *
   * @remarks
   * Returns an empty array when no rows match.
   *
   * @param fundId - The id of the fund.
   *
   * @returns The matching quotas.
   *
   * @example
   * const QUOTAS = await QUOTA_REPO.findAllByFundId(FUND_ID);
   */
  async findAllByFundId(fundId: EntityId): Promise<Quota[]> {
    const ROWS = await this.db
      .select()
      .from(quota)
      .where(eq(quota.fundId, fundId))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves every quota of any provided fund id.
   *
   * @remarks
   * Batched lookup avoids an N+1 query pattern. Returns an empty
   * array when no ids match.
   *
   * @param fundIds - The ids of the funds.
   *
   * @returns The matching quotas.
   *
   * @example
   * const QUOTAS = await QUOTA_REPO.findAllByFundIds(FUND_IDS);
   */
  async findAllByFundIds(fundIds: EntityId[]): Promise<Quota[]> {
    if (fundIds.length === 0) {
      return []
    }

    const ROWS = await this.db
      .select()
      .from(quota)
      .where(inArray(quota.fundId, fundIds))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves the quota for a fund on a given date.
   *
   * @remarks
   * Returns null when no row matches the pair.
   *
   * @param fundId - The id of the fund.
   * @param date - The quota date to match.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const QUOTA = await QUOTA_REPO
   *   .findByFundIdAndDate(FUND_ID, DATE);
   */
  async findByFundIdAndDate(
    fundId: EntityId,
    date: Date
  ): Promise<Quota | null> {
    const [ROW] = await this.db
      .select()
      .from(quota)
      .where(and(eq(quota.fundId, fundId), eq(quota.date, date)))
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Retrieves quotas of the funds within a period.
   *
   * @remarks
   * The period is inclusive on both ends. Batched lookup avoids
   * an
   * N+1 query pattern. Rows are ordered oldest-first by date then
   * createdAt.
   *
   * @param fundIds - The ids of the funds.
   * @param startDate - The start of the period.
   * @param endDate - The end of the period.
   *
   * @returns The matching quotas.
   *
   * @example
   * const QUOTAS = await QUOTA_REPO
   *   .findAllByFundIdsInPeriod(FUND_IDS, START, END);
   */
  async findAllByFundIdsInPeriod(
    fundIds: EntityId[],
    startDate: Date,
    endDate: Date
  ): Promise<Quota[]> {
    if (fundIds.length === 0) {
      return []
    }

    const ROWS = await this.db
      .select()
      .from(quota)
      .where(
        and(
          inArray(quota.fundId, fundIds),
          gte(quota.date, startDate),
          lte(quota.date, endDate)
        )
      )
      .orderBy(asc(quota.date), asc(quota.createdAt))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves the latest quota for the provided fund id.
   *
   * @remarks
   * Orders rows by date descending and takes the first one.
   * Returns null when the fund has no rows.
   *
   * @param fundId - The id of the fund.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const QUOTA = await QUOTA_REPO
   *   .findLatestByFundId(FUND_ID);
   */
  async findLatestByFundId(
    fundId: EntityId
  ): Promise<Quota | null> {
    const [ROW] = await this.db
      .select()
      .from(quota)
      .where(eq(quota.fundId, fundId))
      .orderBy(desc(quota.date))
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Retrieves the latest quota per fund id.
   *
   * @remarks
   * Uses `DISTINCT ON (fund_id)` to resolve the latest row per
   * fund in one query. Returns an empty array when no ids match.
   *
   * @param fundIds - The ids of the funds.
   *
   * @returns The latest quotas.
   *
   * @example
   * const QUOTAS = await QUOTA_REPO
   *   .findLatestByFundIds(FUND_IDS);
   */
  async findLatestByFundIds(
    fundIds: EntityId[]
  ): Promise<Quota[]> {
    if (fundIds.length === 0) {
      return []
    }

    const ROWS = await this.db
      .selectDistinctOn([quota.fundId])
      .from(quota)
      .where(inArray(quota.fundId, fundIds))
      .orderBy(quota.fundId, desc(quota.date))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves all quota dates for the provided fund.
   *
   * @remarks
   * Returns an array of dates (as strings in `yyyy-MM-dd` format)
   * that have quota entries for the fund. Returns an empty array
   * when no quotas match.
   *
   * @param fundId - The unique identifier of the fund.
   *
   * @returns Array of date strings in `yyyy-MM-dd` format.
   *
   * @example
   * const DATES = await QUOTA_REPO
   *   .findAllDatesByFundId(FUND_ID);
   */
  async findAllDatesByFundId(
    fundId: EntityId
  ): Promise<string[]> {
    const ROWS = await this.db
      .select({ date: quota.date })
      .from(quota)
      .where(eq(quota.fundId, fundId))
      .orderBy(asc(quota.date))

    return ROWS.map(
      (row) => row.date.toISOString().split("T")[0]
    )
  }

  /**
   * @summary
   * Upserts a batch of quota rows in bulk.
   *
   * @remarks
   * First queries the existing `(fundId, date)` pairs. Then runs
   * one `INSERT ... ON CONFLICT DO UPDATE` statement and reports
   * the action taken for each record.
   *
   * @param records - The quotas to upsert.
   *
   * @returns The upsert results.
   *
   * @example
   * const RESULTS = await QUOTA_REPO.upsertMany(RECORDS);
   */
  async upsertMany(
    records: UpsertQuota[]
  ): Promise<UpsertQuotaResult[]> {
    if (records.length === 0) {
      return []
    }

    const CONDITIONS = records.map((r) =>
      and(eq(quota.fundId, r.fundId), eq(quota.date, r.date))
    )

    const EXISTING = await this.db
      .select({ fundId: quota.fundId, date: quota.date })
      .from(quota)
      .where(or(...CONDITIONS))

    const EXISTING_SET = new Set(
      EXISTING.map((e) => `${e.fundId}:${e.date.getTime()}`)
    )

    await this.db
      .insert(quota)
      .values(
        records.map((r) => ({
          fundId: r.fundId,
          date: r.date,
          price: r.price,
        }))
      )
      .onConflictDoUpdate({
        target: [quota.fundId, quota.date],
        set: { price: sql`excluded.price` },
      })

    return records.map((r) => ({
      fundId: r.fundId,
      date: r.date,
      price: r.price,
      action: EXISTING_SET.has(`${r.fundId}:${r.date.getTime()}`)
        ? "UPDATE"
        : "INSERT",
    }))
  }

  /**
   * @summary
   * Persists the provided quota.
   *
   * @remarks
   * Inserts a new row when the entity has no id. Updates the
   * existing row or throws `NotFoundError` when missing.
   *
   * @param persisted - The quota to persist.
   *
   * @returns The persisted entity.
   *
   * @example
   * const SAVED = await QUOTA_REPO.save(QUOTA);
   */
  async save(persisted: Quota): Promise<Quota> {
    if (persisted.id) {
      const [ROW] = await this.db
        .update(quota)
        .set(ToUpdate(persisted))
        .where(eq(quota.id, persisted.id))
        .returning()

      if (!ROW) {
        throw new NotFoundError(
          `Quota with id ${persisted.id} was not found.`
        )
      }

      return ToDomain(ROW)
    }

    const [ROW] = await this.db
      .insert(quota)
      .values(ToInsert(persisted))
      .returning()

    return ToDomain(ROW)
  }

  /**
   * @summary
   * Removes the quota with the provided id.
   *
   * @remarks
   * Resolves when the row is removed.
   *
   * @param id - The unique identifier of the quota.
   *
   * @example
   * await QUOTA_REPO.delete(ID);
   */
  async delete(id: EntityId): Promise<void> {
    await this.db.delete(quota).where(eq(quota.id, id))
  }
}
