/**
 * @summary
 * Defines the Norm contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Norm } from "@domain/norm/entities/norm.entity"
import type { EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `Norm` entities.
 *
 * @remarks
 * An `INorm` persists, retrieves, and removes norms. Supports
 * lookup by id and category id.
 *
 * @example
 * const NORM = await NORM_REPO.findById(ID);
 */
export interface INorm {
  /**
   * @summary
   * Retrieves the norm with the provided id.
   *
   * @remarks
   * Returns null when no norm matches.
   *
   * @param id - The unique identifier of the norm.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const NORM = await NORM_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<Norm | null>

  /**
   * @summary
   * Retrieves all norms belonging to the provided category.
   *
   * @remarks
   * Returns an empty array when no norms match.
   *
   * @param categoryId - The unique identifier of the category.
   *
   * @returns The matching entries.
   *
   * @example
   * const NORMS = await NORM_REPO.findAllByCategoryId(CAT_ID);
   */
  findAllByCategoryId(categoryId: EntityId): Promise<Norm[]>

  /**
   * @summary
   * Retrieves all norms belonging to the provided categories.
   *
   * @remarks
   * Returns an empty array when no norms match.
   *
   * @param categoryIds - The identifiers of the categories.
   *
   * @returns The matching entries.
   *
   * @example
   * const NORMS = await NORM_REPO
   *   .findAllByCategoryIds(CATEGORY_IDS);
   */
  findAllByCategoryIds(categoryIds: EntityId[]): Promise<Norm[]>

  /**
   * @summary
   * Persists the provided norm.
   *
   * @remarks
   * Inserts a new record when the norm has no id; otherwise
   * updates the existing record.
   *
   * @param norm - The norm to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const NORM = await NORM_REPO.save(NEW_NORM);
   */
  save(norm: Norm): Promise<Norm>

  /**
   * @summary
   * Removes the norm with the provided id.
   *
   * @remarks
   * Resolves when the norm is removed.
   *
   * @param id - The unique identifier of the norm.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await NORM_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>
}
