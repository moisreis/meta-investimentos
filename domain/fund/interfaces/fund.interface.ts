/**
 * @summary
 * Defines the Fund contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Fund } from "@domain/fund/entities/fund.entity"
import type { CNPJ, EntityId } from "@/value-objects"

// Count of fund rows linked to a category.
export interface CategoryRowCount {
  // The unique identifier of the category.
  categoryId: EntityId

  // The number of linked fund rows.
  count: number
}

/**
 * @summary
 * Defines the repository contract for `Fund` entities.
 *
 * @remarks
 * An `IFund` persists, retrieves, and removes funds. Supports
 * lookup by id and cnpj.
 *
 * @example
 * const FUND = await FUND_REPO.findById(ID);
 */
export interface IFund {
  /**
   * @summary
   * Retrieves the fund with the provided id.
   *
   * @remarks
   * Returns null when no fund matches.
   *
   * @param id - The unique identifier of the fund.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const FUND = await FUND_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<Fund | null>

  /**
   * @summary
   * Retrieves the fund with the provided cnpj.
   *
   * @remarks
   * Returns null when no fund matches.
   *
   * @param cnpj - The cnpj of the fund.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const FUND = await FUND_REPO.findByCnpj(CNPJ);
   */
  findByCnpj(cnpj: CNPJ): Promise<Fund | null>

  /**
   * @summary
   * Retrieves all funds, optionally paginated.
   *
   * @remarks
   * Use limit and offset to paginate results.
   *
   * @param options - The pagination options.
   *
   * @returns The matching entries.
   *
   * @example
   * const FUNDS = await FUND_REPO.findAll();
   */
  findAll(options?: {
    limit?: number
    offset?: number
  }): Promise<Fund[]>

  /**
   * @summary
   * Retrieves all funds with the provided ids.
   *
   * @remarks
   * Returns an empty array when no funds match.
   *
   * @param ids - The unique identifiers of the funds.
   *
   * @returns The matching entries.
   *
   * @example
   * const FUNDS = await FUND_REPO.findAllByIds(IDS);
   */
  findAllByIds(ids: EntityId[]): Promise<Fund[]>

  /**
   * @summary
   * Retrieves all funds belonging to the provided bank.
   *
   * @remarks
   * Returns an empty array when no funds match.
   *
   * @param bankId - The id of the bank.
   *
   * @returns The matching entries.
   *
   * @example
   * const FUNDS = await FUND_REPO
   *   .findAllByBankId(BANK_ID);
   */
  findAllByBankId(bankId: EntityId): Promise<Fund[]>

  /**
   * @summary
   * Retrieves all funds with the provided benchmark.
   *
   * @remarks
   * Returns an empty array when no funds match.
   *
   * @param benchmarkId - The id of the benchmark.
   *
   * @returns The matching entries.
   *
   * @example
   * const FUNDS = await FUND_REPO
   *   .findAllByBenchmarkId(BENCHMARK_ID);
   */
  findAllByBenchmarkId(benchmarkId: EntityId): Promise<Fund[]>

  /**
   * @summary
   * Retrieves all funds with the provided norm.
   *
   * @remarks
   * Returns an empty array when no funds match.
   *
   * @param normId - The id of the norm.
   *
   * @returns The matching entries.
   *
   * @example
   * const FUNDS = await FUND_REPO
   *   .findAllByNormId(NORM_ID);
   */
  findAllByNormId(normId: EntityId): Promise<Fund[]>

  /**
   * @summary
   * Retrieves all funds in the provided category.
   *
   * @remarks
   * Returns an empty array when no funds match.
   *
   * @param categoryId - The id of the category.
   *
   * @returns The matching entries.
   *
   * @example
   * const FUNDS = await FUND_REPO
   *   .findAllByCategoryId(CATEGORY_ID);
   */
  findAllByCategoryId(categoryId: EntityId): Promise<Fund[]>

  /**
   * @summary
   * Counts the fund rows linked to each provided category.
   *
   * @remarks
   * Returns an entry per matched category and an empty array when
   * the input is empty. Categories without funds are absent from
   * the result.
   *
   * @param categoryIds - The identifiers of the categories.
   *
   * @returns The fund count per category.
   *
   * @example
   * const COUNTS = await FUND_REPO
   *   .countByCategoryIds(CATEGORY_IDS);
   */
  countByCategoryIds(
    categoryIds: EntityId[]
  ): Promise<CategoryRowCount[]>

  /**
   * @summary
   * Persists the provided fund.
   *
   * @remarks
   * Inserts a new record when the fund has no id; otherwise
   * updates the existing record.
   *
   * @param fund - The fund to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const FUND = await FUND_REPO.save(NEW_FUND);
   */
  save(fund: Fund): Promise<Fund>

  /**
   * @summary
   * Removes the fund with the provided id.
   *
   * @remarks
   * Resolves when the fund is removed.
   *
   * @param id - The unique identifier of the fund.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await FUND_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>

  /**
   * @summary
   * Removes the funds with the provided ids.
   *
   * @remarks
   * Resolves when the rows are removed.
   *
   * @param ids - The unique identifiers of the funds.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await FUND_REPO.deleteByIds(IDS);
   */
  deleteByIds(ids: EntityId[]): Promise<void>
}
