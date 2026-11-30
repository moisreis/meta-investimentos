/**
 * @summary
 * Defines the Quota contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Quota } from "@domain/quota/entities/quota.entity"
import type { EntityId } from "@/value-objects"

export interface UpsertQuota {
  fundId: string
  date: Date
  price: string
}

export interface UpsertQuotaResult {
  fundId: string
  date: Date
  price: string
  action: "INSERT" | "UPDATE"
}

/**
 * @summary
 * Defines the repository contract for `Quota` entities.
 *
 * @remarks
 * An `IQuota` persists, retrieves, and removes quotas. Supports
 * lookup by id, fund id, and date. Bulk import uses the
 * `UpsertQuota` input and `UpsertQuotaResult` output shapes.
 *
 * @example
 * const QUOTA = await QUOTA_REPO.findById(ID);
 */
export interface IQuota {
  /**
   * @summary
   * Retrieves the quota with the provided id.
   *
   * @remarks
   * Returns null when no quota matches.
   *
   * @param id - The unique identifier of the quota.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const QUOTA = await QUOTA_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<Quota | null>

  /**
   * @summary
   * Retrieves all quotas of the provided fund.
   *
   * @remarks
   * Returns an empty array when no quotas match.
   *
   * @param fundId - The unique identifier of the fund.
   *
   * @returns The matching entries.
   *
   * @example
   * const QUOTAS = await QUOTA_REPO.findAllByFundId(FUND_ID);
   */
  findAllByFundId(fundId: EntityId): Promise<Quota[]>

  /**
   * @summary
   * Retrieves the quota of the fund on the provided date.
   *
   * @remarks
   * Returns null when no quota matches.
   *
   * @param fundId - The unique identifier of the fund.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const QUOTA = await QUOTA_REPO
   *   .findByFundIdAndDate(FUND_ID, DATE);
   */
  findByFundIdAndDate(
    fundId: EntityId,
    date: Date
  ): Promise<Quota | null>

  /**
   * @summary
   * Retrieves the most recent quota of the provided fund.
   *
   * @remarks
   * Returns null when the fund has no quota.
   *
   * @param fundId - The unique identifier of the fund.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const QUOTA = await QUOTA_REPO
   *   .findLatestByFundId(FUND_ID);
   */
  findLatestByFundId(fundId: EntityId): Promise<Quota | null>

  /**
   * @summary
   * Retrieves all quotas of the provided funds.
   *
   * @remarks
   * Returns an empty array when no quotas match.
   *
   * @param fundIds - The ids of the funds.
   *
   * @returns The matching entries.
   *
   * @example
   * const QUOTAS = await QUOTA_REPO.findAllByFundIds(FUND_IDS);
   */
  findAllByFundIds(fundIds: EntityId[]): Promise<Quota[]>

  /**
   * @summary
   * Retrieves the latest quota of each provided fund.
   *
   * @remarks
   * Returns an empty array when no quotas match.
   *
   * @param fundIds - The ids of the funds.
   *
   * @returns The matching entries.
   *
   * @example
   * const QUOTAS = await QUOTA_REPO
   *   .findLatestByFundIds(FUND_IDS);
   */
  findLatestByFundIds(fundIds: EntityId[]): Promise<Quota[]>

  /**
   * @summary
   * Retrieves quotas of the funds dated within the period.
   *
   * @remarks
   * The period is inclusive of both dates. Returns an empty array
   * when no quotas match.
   *
   * @param fundIds - The ids of the funds.
   *
   * @returns The matching entries.
   *
   * @example
   * const QUOTAS = await QUOTA_REPO
   *   .findAllByFundIdsInPeriod(FUND_IDS, START, END);
   */
  findAllByFundIdsInPeriod(
    fundIds: EntityId[],
    startDate: Date,
    endDate: Date
  ): Promise<Quota[]>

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
  findAllDatesByFundId(fundId: EntityId): Promise<string[]>

  /**
   * @summary
   * Persists the provided quota.
   *
   * @remarks
   * Inserts a new record when the quota has no id; otherwise
   * updates the existing record.
   *
   * @param quota - The quota to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const QUOTA = await QUOTA_REPO.save(NEW_QUOTA);
   */
  save(quota: Quota): Promise<Quota>

  /**
   * @summary
   * Upserts a batch of quota rows in bulk.
   *
   * @remarks
   * Inserts a row when no quota exists for the `(fundId, date)`
   * pair; otherwise updates the existing price.
   *
   * @param records - The records to upsert.
   *
   * @returns The upsert results.
   *
   * @example
   * const RESULTS = await QUOTA_REPO.upsertMany(RECORDS);
   */
  upsertMany(
    records: UpsertQuota[]
  ): Promise<UpsertQuotaResult[]>

  /**
   * @summary
   * Removes the quota with the provided id.
   *
   * @remarks
   * Resolves when the quota is removed.
   *
   * @param id - The unique identifier of the quota.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await QUOTA_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>
}
