/**
 * @summary
 * Maps Category values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Category } from "@domain/category/entities/category.entity"
import { category } from "@db-schemas/category.schema"

/**
 * @summary
 * Maps a category persistence row into a domain entity.
 *
 * @remarks
 * Reconstructs domain value objects from their persisted
 * primitive representations.
 *
 * @param row - Database row returned by **Drizzle**.
 *
 * @returns The hydrated entity.
 *
 * @example
 * const CAT = ToDomain(ROW);
 */
export function ToDomain(
  row: typeof category.$inferSelect
): Category {
  return Category.create(
    {
      name: row.name,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    },
    row.id
  )
}

/**
 * @summary
 * Maps a category domain entity into persistence data.
 *
 * @remarks
 * Unwraps domain value objects into their primitive database
 * representations.
 *
 * @param entity - Category domain entity.
 *
 * @returns Row insert values.
 *
 * @example
 * const CAT = ToInsert(CAT);
 */
export function ToInsert(
  entity: Category
): typeof category.$inferInsert {
  return {
    name: entity.name,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }
}

/**
 * @summary
 * Maps a category entity into update values.
 *
 * @remarks
 * Omits `createdAt` and `updatedAt`. The first never changes;
 * the second refreshes via `$onUpdate`.
 *
 * @param entity - Category domain entity.
 *
 * @returns Row update values.
 *
 * @example
 * const CAT = ToUpdate(CAT);
 */
export function ToUpdate(
  entity: Category
): Partial<typeof category.$inferInsert> {
  return {
    name: entity.name,
  }
}
