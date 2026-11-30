/**
 * @summary
 * Maps Portfolio values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Portfolio } from "@domain/portfolio/entities/portfolio.entity"
import { EntityId, SignedPercentage } from "@/value-objects"
import { portfolio } from "@db-schemas/portfolio.schema"

/**
 * @summary
 * Maps a portfolio persistence row into a domain entity.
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
 * const PORTFOLIO = ToDomain(ROW);
 */
export function ToDomain(
  row: typeof portfolio.$inferSelect
): Portfolio {
  return Portfolio.create(
    {
      acronym: row.acronym,
      name: row.name,
      userId: EntityId.create(row.userId),
      annualInterestRate: SignedPercentage.create(
        row.annualInterestRate
      ),
      version: row.version,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    },
    row.id
  )
}

/**
 * @summary
 * Maps a portfolio domain entity into persistence data.
 *
 * @remarks
 * Unwraps domain value objects into their primitive database
 * representations.
 *
 * @param entity - Portfolio domain entity.
 *
 * @returns Row insert values.
 *
 * @example
 * const PORTFOLIO = ToInsert(PORTFOLIO);
 */
export function ToInsert(
  entity: Portfolio
): typeof portfolio.$inferInsert {
  return {
    acronym: entity.acronym,
    name: entity.name,
    userId: entity.userId,
    annualInterestRate:
      entity.annualInterestRate.value.toString(),
    version: entity.version,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }
}

/**
 * @summary
 * Maps an entity into update values.
 *
 * @remarks
 * Omits `createdAt`, `updatedAt` and `version`. The first never
 * changes; the second refreshes via `$onUpdate`. `version` is
 * managed by the repository to implement optimistic locking.
 *
 * @param entity - Portfolio domain entity.
 *
 * @returns Row update values.
 *
 * @example
 * const PORTFOLIO = ToUpdate(PORTFOLIO);
 */
export function ToUpdate(
  entity: Portfolio
): Partial<typeof portfolio.$inferInsert> {
  return {
    acronym: entity.acronym,
    name: entity.name,
    userId: entity.userId,
    annualInterestRate:
      entity.annualInterestRate.value.toString(),
  }
}
