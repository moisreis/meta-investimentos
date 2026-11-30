/**
 * @summary
 * Defines the Position Performance contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { PositionPerformance } from "@domain/position-performance/entities/position-performance.entity"
import type { EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `PositionPerformance`.
 *
 * @remarks
 * An `IPositionPerformance` persists, retrieves, and removes
 * performances. Supports lookup by id, position id, date, and
 * the latest entry of a position.
 *
 * @example
 * const PERF = await PERF_REPO.findById(ID);
 */
export interface IPositionPerformance {
  /**
   * @summary
   * Retrieves the performance with the provided id.
   *
   * @remarks
   * Returns null when no performance matches.
   *
   * @param id - The unique identifier of the performance.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const PERF = await PERF_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<PositionPerformance | null>

  /**
   * @summary
   * Retrieves all performances of the provided position.
   *
   * @remarks
   * Returns an empty array when no performances match.
   *
   * @param positionId - The unique identifier of the position.
   *
   * @returns The matching entries.
   *
   * @example
   * const PERFS = await PERF_REPO.findAllByPositionId(POS_ID);
   */
  findAllByPositionId(
    positionId: EntityId
  ): Promise<PositionPerformance[]>

  /**
   * @summary
   * Retrieves all performances of the provided positions.
   *
   * @remarks
   * Returns an empty array when no performances match.
   *
   * @param positionIds - The identifiers of the positions.
   *
   * @returns The matching entries.
   *
   * @example
   * const PERFS = await PERF_REPO
   *   .findAllByPositionIds(POSITION_IDS);
   */
  findAllByPositionIds(
    positionIds: EntityId[]
  ): Promise<PositionPerformance[]>

  /**
   * @summary
   * Retrieves the position's performance on a date.
   *
   * @remarks
   * Returns null when no performance matches.
   *
   * @param positionId - The unique identifier of the position.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const PERF = await PERF_REPO
   *   .findByPositionIdAndDate(POS_ID, DATE);
   */
  findByPositionIdAndDate(
    positionId: EntityId,
    date: Date
  ): Promise<PositionPerformance | null>

  /**
   * @summary
   * Retrieves the latest performance of the position.
   *
   * @remarks
   * Returns null when the position has no performance.
   *
   * @param positionId - The unique identifier of the position.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const PERF = await PERF_REPO
   *   .findLatestByPositionId(POS_ID, TARGET_DATE);
   */
  findLatestByPositionId(
    positionId: EntityId,
    before: Date
  ): Promise<PositionPerformance | null>

  /**
   * @summary
   * Retrieves the latest performance of each provided position.
   *
   * @remarks
   * Returns an empty array when a position has no performance.
   * Only the latest entry of each position is returned.
   *
   * @param positionIds - The identifiers of the positions.
   *
   * @returns The latest snapshots.
   *
   * @example
   * const PERFS = await PERF_REPO
   *   .findLatestByPositionIds(POSITION_IDS, TARGET_DATE);
   */
  findLatestByPositionIds(
    positionIds: EntityId[],
    before: Date
  ): Promise<PositionPerformance[]>

  /**
   * @summary
   * Persists the provided performance.
   *
   * @remarks
   * Inserts a new record when the performance has no id; otherwise
   * updates the existing record.
   *
   * @param positionPerformance - The performance to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const PERF = await PERF_REPO.save(NEW_PERF);
   */
  save(
    positionPerformance: PositionPerformance
  ): Promise<PositionPerformance>

  /**
   * @summary
   * Removes the performance with the provided id.
   *
   * @remarks
   * Resolves when the performance is removed.
   *
   * @param id - The unique identifier of the performance.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await PERF_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>
}
