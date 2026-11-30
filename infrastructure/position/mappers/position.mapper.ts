/**
 * @summary
 * Maps Position values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Position } from "@domain/position/entities/position.entity"
import {
  EntityId,
  PositiveMoney,
  SignedPercentage,
} from "@/value-objects"
import { position } from "@db-schemas/position.schema"

/**
 * @summary
 * Maps a position persistence row into a domain entity.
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
 * const POS = ToDomain(ROW);
 */
export function ToDomain(
  row: typeof position.$inferSelect
): Position {
  return Position.create(
    {
      portfolioId: EntityId.create(row.portfolioId),
      fundId: EntityId.create(row.fundId),
      initialBalance: row.initialBalance
        ? PositiveMoney.create(row.initialBalance)
        : null,
      initialBalanceDate: row.initialBalanceDate,
      allocation: SignedPercentage.create(row.allocation),
      version: row.version,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    },
    row.id
  )
}

/**
 * @summary
 * Maps a position domain entity into persistence data.
 *
 * @remarks
 * Unwraps domain value objects into their primitive database
 * representations.
 *
 * @param entity - Position domain entity.
 *
 * @returns Row insert values.
 *
 * @example
 * const POS = ToInsert(POS);
 */
export function ToInsert(
  entity: Position
): typeof position.$inferInsert {
  return {
    portfolioId: entity.portfolioId,
    fundId: entity.fundId,
    initialBalance:
      entity.initialBalance?.value.toString() ?? null,
    initialBalanceDate: entity.initialBalanceDate,
    allocation: entity.allocation.value.toString(),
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
 * Omits `createdAt`, `updatedAt`, and `version`. The first never
 * changes; the second refreshes via `$onUpdate`; the version is
 * managed by the repository.
 *
 * @param entity - Position domain entity.
 *
 * @returns Row update values.
 *
 * @example
 * const POS = ToUpdate(POS);
 */
export function ToUpdate(
  entity: Position
): Partial<typeof position.$inferInsert> {
  return {
    portfolioId: entity.portfolioId,
    fundId: entity.fundId,
    initialBalance:
      entity.initialBalance?.value.toString() ?? null,
    initialBalanceDate: entity.initialBalanceDate,
    allocation: entity.allocation.value.toString(),
  }
}
