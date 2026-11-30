/**
 * @summary
 * Maps Statement values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Statement } from "@domain/statement/entities/statement.entity"
import { EntityId } from "@/value-objects"
import { statement } from "@db-schemas/statement.schema"

/**
 * @summary
 * Maps a statement persistence row into a domain entity.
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
 * const STATEMENT = ToDomain(ROW);
 */
export function ToDomain(
  row: typeof statement.$inferSelect
): Statement {
  return Statement.create(
    {
      portfolioId: row.portfolioId
        ? EntityId.create(row.portfolioId)
        : null,
      periodStart: new Date(row.periodStart),
      periodEnd: new Date(row.periodEnd),
      fileUrl: row.fileUrl,
      generatedByUserId: row.generatedByUserId
        ? EntityId.create(row.generatedByUserId)
        : null,
      createdAt: row.createdAt,
    },
    row.id
  )
}

/**
 * @summary
 * Maps a statement domain entity into persistence data.
 *
 * @remarks
 * Unwraps domain value objects into their primitive database
 * representations.
 *
 * @param entity - Statement domain entity.
 *
 * @returns Row insert values.
 *
 * @example
 * const STATEMENT = ToInsert(STATEMENT);
 */
export function ToInsert(
  entity: Statement
): typeof statement.$inferInsert {
  return {
    portfolioId: entity.portfolioId,
    periodStart: entity.periodStart.toISOString(),
    periodEnd: entity.periodEnd.toISOString(),
    fileUrl: entity.fileUrl,
    generatedByUserId: entity.generatedByUserId,
    createdAt: entity.createdAt,
  }
}

/**
 * @summary
 * Maps an entity into update values.
 *
 * @remarks
 * Omits `createdAt` and `updatedAt`. The first never changes;
 * the second refreshes via `$onUpdate`.
 *
 * @param entity - Statement domain entity.
 *
 * @returns Row update values.
 *
 * @example
 * const STATEMENT = ToUpdate(STATEMENT);
 */
export function ToUpdate(
  entity: Statement
): Partial<typeof statement.$inferInsert> {
  return {
    portfolioId: entity.portfolioId,
    periodStart: entity.periodStart.toISOString(),
    periodEnd: entity.periodEnd.toISOString(),
    fileUrl: entity.fileUrl,
    generatedByUserId: entity.generatedByUserId,
  }
}
