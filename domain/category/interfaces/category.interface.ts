/**
 * @summary
 * Defines the Category contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Category } from "@domain/category/entities/category.entity"
import type { EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `Category` entities.
 *
 * @remarks
 * An `ICategory` persists, retrieves, and removes categories.
 * Supports lookup by id and name.
 *
 * @example
 * const CAT = await CATEGORY_REPO.findById(ID);
 */
export interface ICategory {
  /**
   * @summary
   * Retrieves the category with the provided id.
   *
   * @remarks
   * Returns null when no category matches.
   *
   * @param id - The unique identifier of the category.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const CAT = await CATEGORY_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<Category | null>

  /**
   * @summary
   * Retrieves the category with the provided name.
   *
   * @remarks
   * Returns null when no category matches.
   *
   * @param name - The name of the category.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const CAT = await CATEGORY_REPO.findByName(NAME);
   */
  findByName(name: string): Promise<Category | null>

  /**
   * @summary
   * Retrieves all categories, optionally paginated.
   *
   * @remarks
   * Use limit and offset to paginate results.
   *
   * @param options - The pagination options.
   *
   * @returns The matching entries.
   *
   * @example
   * const CATS = await CATEGORY_REPO.findAll();
   */
  findAll(options?: {
    limit?: number
    offset?: number
  }): Promise<Category[]>

  /**
   * @summary
   * Retrieves all categories with the provided ids.
   *
   * @remarks
   * Returns an empty array when no categories match.
   *
   * @param ids - The unique identifiers of the categories.
   *
   * @returns The matching entries.
   *
   * @example
   * const CATS = await CATEGORY_REPO.findAllByIds(IDS);
   */
  findAllByIds(ids: EntityId[]): Promise<Category[]>

  /**
   * @summary
   * Persists the provided category.
   *
   * @remarks
   * Inserts a new record when the category has no id; otherwise
   * updates the existing record.
   *
   * @param category - The category to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const CAT = await CATEGORY_REPO.save(NEW_CAT);
   */
  save(category: Category): Promise<Category>

  /**
   * @summary
   * Removes the category with the provided id.
   *
   * @remarks
   * Resolves when the category is removed.
   *
   * @param id - The unique identifier of the category.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await CATEGORY_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>

  /**
   * @summary
   * Removes the categories with the provided ids.
   *
   * @remarks
   * Resolves when the rows are removed.
   *
   * @param ids - The unique identifiers of the categories.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await CATEGORY_REPO.deleteByIds(IDS);
   */
  deleteByIds(ids: EntityId[]): Promise<void>
}
