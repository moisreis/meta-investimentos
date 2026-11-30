/**
 * @summary
 * Defines the Application contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Application } from "@domain/application/entities/application.entity"
import type {
  EntityId,
  PositiveMoney,
  QuotaQuantity,
} from "@/value-objects"

/**
 * @summary
 * Aggregates applications within a date range.
 *
 * @remarks
 * Carries the summed amount and quota values of the matching
 * applications, or `null` when none match.
 *
 * @example
 * const TOTALS = { amount: null, quotas: null };
 */
export interface ApplicationTotals {
  // Sum of application amounts, or `null` when none.
  amount: PositiveMoney | null

  // Sum of application quotas, or `null` when none.
  quotas: QuotaQuantity | null
}

/**
 * @summary
 * Defines the repository contract for `Application` entities.
 *
 * @remarks
 * An `IApplication` persists, retrieves, and removes
 * applications. Supports lookup by id, position id, and date
 * period.
 *
 * @example
 * const APP = await APP_REPO.findById(ID);
 */
export interface IApplication {
  /**
   * @summary
   * Retrieves the application with the provided id.
   *
   * @remarks
   * Returns null when no application matches.
   *
   * @param id - The unique identifier of the application.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const APP = await APP_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<Application | null>

  /**
   * @summary
   * Retrieves all applications of the provided position.
   *
   * @remarks
   * Returns an empty array when no applications match.
   *
   * @param positionId - The unique identifier of the position.
   *
   * @returns The matching entries.
   *
   * @example
   * const APPS = await APP_REPO.findAllByPositionId(POS_ID);
   */
  findAllByPositionId(
    positionId: EntityId
  ): Promise<Application[]>

  /**
   * @summary
   * Retrieves the position's applications in the period.
   *
   * @remarks
   * The period is inclusive of both dates. Returns an empty array
   * when no applications match.
   *
   * @param positionId - The unique identifier of the position.
   *
   * @returns The matching entries.
   *
   * @example
   * const APPS = await APP_REPO
   *   .findAllByPositionIdInPeriod(POS_ID, START, END);
   */
  findAllByPositionIdInPeriod(
    positionId: EntityId,
    startDate: Date,
    endDate: Date
  ): Promise<Application[]>

  /**
   * @summary
   * Retrieves the positions' applications in the period.
   *
   * @remarks
   * The period is inclusive of both dates. Reversed applications
   * are excluded. Returns an empty array when no active
   * applications match.
   *
   * @param positionIds - The identifiers of the positions.
   *
   * @returns The matching entries.
   *
   * @example
   * const APPS = await APP_REPO
   *   .findAllByPositionIdsInPeriod(POS_IDS, START, END);
   */
  findAllByPositionIdsInPeriod(
    positionIds: EntityId[],
    startDate: Date,
    endDate: Date
  ): Promise<Application[]>

  /**
   * @summary
   * Retrieves all applications of the provided positions.
   *
   * @remarks
   * Returns an empty array when no applications match or when the
   * input list is empty. Rows are ordered oldest-first so **FIFO**
   * consumption is deterministic.
   *
   * @param positionIds - The identifiers of the positions.
   *
   * @returns The matching entries.
   *
   * @example
   * const APPS = await APP_REPO
   *   .findAllByPositionIds(POS_IDS);
   */
  findAllByPositionIds(
    positionIds: EntityId[]
  ): Promise<Application[]>

  /**
   * @summary
   * Sums application amounts and quotas within the period.
   *
   * @remarks
   * The period is inclusive of both dates. Returns null values
   * when no applications match.
   *
   * @param positionId - The identifier of the position.
   *
   * @returns Summed totals or `null`.
   *
   * @example
   * const TOTALS = await APP_REPO
   *   .sumByPositionIdInPeriod(POS_ID, START, END);
   */
  sumByPositionIdInPeriod(
    positionId: EntityId,
    startDate: Date,
    endDate: Date
  ): Promise<ApplicationTotals>

  /**
   * @summary
   * Persists the provided application.
   *
   * @remarks
   * Inserts a new record when the application has no id; otherwise
   * updates the existing record.
   *
   * @param application - The application to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const APP = await APP_REPO.save(NEW_APP);
   */
  save(application: Application): Promise<Application>

  /**
   * @summary
   * Removes the application with the provided id.
   *
   * @remarks
   * Resolves when the application is removed.
   *
   * @param id - The unique identifier of the application.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await APP_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>
}
