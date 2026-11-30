/**
 * @summary
 * Implements the Category repository.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { asc, eq, inArray } from "drizzle-orm"
import type {
  PgAsyncDatabase,
  PgQueryResultHKT,
} from "drizzle-orm/pg-core"

import { Category } from "@domain/category/entities/category.entity"
import type { ICategory } from "@domain/category/interfaces/category.interface"
import type { EntityId } from "@/value-objects"
import {
  ToDomain,
  ToInsert,
  ToUpdate,
} from "../mappers/category.mapper"
import { category } from "@db-schemas/category.schema"
import { NotFoundError } from "@errors/not-found.error"

export type DbClient = PgAsyncDatabase<PgQueryResultHKT>

/**
 * @summary
 * Implements the category persistence contract.
 *
 * @remarks
 * Maps `category` rows to `Category` entities and back. Lookups
 * rely on the primary key and the name unique constraint.
 *
 * @example
 * const REPO = new CategoryRepository(DB_CLIENT);
 */
export class CategoryRepository implements ICategory {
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
   * const REPO = new CategoryRepository(DB_CLIENT);
   */
  constructor(db: DbClient) {
    this.db = db
  }

  /**
   * @summary
   * Retrieves the category with the provided id.
   *
   * @remarks
   * Returns null when no row matches the id.
   *
   * @param id - The unique identifier of the category.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const CAT = await CATEGORY_REPO.findById(ID);
   */
  async findById(id: EntityId): Promise<Category | null> {
    const [ROW] = await this.db
      .select()
      .from(category)
      .where(eq(category.id, id))
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Retrieves the category with the provided name.
   *
   * @remarks
   * Returns null when no row matches the name.
   *
   * @param name - The unique name of the category.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const CAT = await CATEGORY_REPO
   *   .findByName("Fixed Income");
   */
  async findByName(name: string): Promise<Category | null> {
    const [ROW] = await this.db
      .select()
      .from(category)
      .where(eq(category.name, name))
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Retrieves all categories, optionally paginated.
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
   * const CATS = await CATEGORY_REPO.findAll({
   *   limit: 10,
   *   offset: 0,
   * });
   */
  async findAll(options?: {
    limit?: number
    offset?: number
  }): Promise<Category[]> {
    const QUERY = this.db
      .select()
      .from(category)
      .orderBy(asc(category.name))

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
   * Retrieves all categories with any of the provided ids.
   *
   * @remarks
   * Batched lookup avoids an N+1 query pattern. Returns an empty
   * array when no ids match.
   *
   * @param ids - The ids of the categories to retrieve.
   *
   * @returns The matching entities.
   *
   * @example
   * const CATS = await CATEGORY_REPO
   *   .findAllByIds(IDS);
   */
  async findAllByIds(ids: EntityId[]): Promise<Category[]> {
    if (ids.length === 0) {
      return []
    }

    const ROWS = await this.db
      .select()
      .from(category)
      .where(inArray(category.id, ids))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Persists the provided category.
   *
   * @remarks
   * Inserts a new row when the entity has no id. Updates the
   * existing row otherwise.
   *
   * @param persisted - The category to persist.
   *
   * @returns The persisted entity.
   *
   * @example
   * const SAVED = await CATEGORY_REPO.save(CATEGORY);
   */
  async save(persisted: Category): Promise<Category> {
    if (persisted.id) {
      const [ROW] = await this.db
        .update(category)
        .set(ToUpdate(persisted))
        .where(eq(category.id, persisted.id))
        .returning()

      if (!ROW) {
        throw new NotFoundError(
          `Category with id ${persisted.id} was not found.`
        )
      }

      return ToDomain(ROW)
    }

    const [ROW] = await this.db
      .insert(category)
      .values(ToInsert(persisted))
      .returning()

    return ToDomain(ROW)
  }

  /**
   * @summary
   * Removes the category with the provided id.
   *
   * @remarks
   * Resolves when the row is removed.
   *
   * @param id - The unique identifier of the category.
   *
   * @example
   * await CATEGORY_REPO.delete(ID);
   */
  async delete(id: EntityId): Promise<void> {
    await this.db.delete(category).where(eq(category.id, id))
  }

  /**
   * @summary
   * Removes the categories with the provided ids.
   *
   * @remarks
   * A batched delete avoids an N+1 query pattern. Resolves when
   * the rows are removed; a no-op for an empty input.
   *
   * @param ids - The ids of the categories to remove.
   *
   * @example
   * await CATEGORY_REPO.deleteByIds(IDS);
   */
  async deleteByIds(ids: EntityId[]): Promise<void> {
    if (ids.length === 0) {
      return
    }

    await this.db
      .delete(category)
      .where(inArray(category.id, ids))
  }
}
