/**
 * @summary
 * Executes the Delete Position Performance use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IPositionPerformance } from "@domain/position-performance/interfaces/position-performance.interface"
import { NotFoundError } from "@errors/not-found.error"
import { EntityId } from "@/value-objects"

export interface DeletePositionPerformanceInput {
  performanceId: string
}

/**
 * @summary
 * Deletes an existing `PositionPerformance`.
 *
 * @remarks
 * Fetches the performance and removes it when it exists. Throws
 * **NotFoundError** when no performance matches the provided id.
 *
 * @example
 * await DELETE_POSITION_PERFORMANCE_USE_CASE.execute({
 *   performanceId: "performance-1",
 * });
 */
export class DeletePositionPerformanceUseCase {
  constructor(
    private positionPerformanceRepository: IPositionPerformance
  ) {}

  /**
   * @summary
   * Deletes the position performance with the provided id.
   *
   * @remarks
   * Fetches the performance and removes it when it exists. Throws
   * **NotFoundError** when no performance matches the provided id.
   *
   * @param input - Payload with the target performance id.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await DELETE_POSITION_PERFORMANCE_USE_CASE.execute({
   *   performanceId: "performance-1",
   * });
   */
  async execute(
    input: DeletePositionPerformanceInput
  ): Promise<void> {
    const ID = EntityId.create(input.performanceId)
    const PERFORMANCE =
      await this.positionPerformanceRepository.findById(ID)
    if (!PERFORMANCE) {
      throw new NotFoundError("`PositionPerformance` not found.")
    }
    await this.positionPerformanceRepository.delete(ID)
  }
}
