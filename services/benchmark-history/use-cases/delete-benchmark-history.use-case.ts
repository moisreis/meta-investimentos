/**
 * @summary
 * Executes the Delete Benchmark History use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IBenchmarkHistory } from "@domain/benchmark-history/interfaces/benchmark-history.interface"
import { NotFoundError } from "@errors/not-found.error"
import { EntityId } from "@/value-objects"

export interface DeleteBenchmarkHistoryInput {
  benchmarkHistoryId: string
}

/**
 * @summary
 * Deletes an existing `BenchmarkHistory`.
 *
 * @remarks
 * Fetches the entry and removes it when it exists. Throws
 * **NotFoundError** when no entry matches the provided id, so a
 * stale row menu reports a missing entry instead of silently
 * succeeding.
 *
 * @example
 * await DELETE_BENCHMARK_HISTORY.execute({
 *   benchmarkHistoryId: "history-1",
 * });
 */
export class DeleteBenchmarkHistoryUseCase {
  constructor(
    private benchmarkHistoryRepository: IBenchmarkHistory
  ) {}

  /**
   * @summary
   * Deletes the benchmark history with the provided id.
   *
   * @remarks
   * Fetches the entry and removes it when it exists. Throws
   * **NotFoundError** when no entry matches the provided id.
   *
   * @param input - The entry id payload.
   *
   * @returns Resolves when the entry is removed.
   *
   * @example
   * await DELETE_BENCHMARK_HISTORY.execute({
   *   benchmarkHistoryId: "history-1",
   * });
   */
  async execute(
    input: DeleteBenchmarkHistoryInput
  ): Promise<void> {
    const ID = EntityId.create(input.benchmarkHistoryId)
    const ENTRY =
      await this.benchmarkHistoryRepository.findById(ID)
    if (!ENTRY) {
      throw new NotFoundError("`BenchmarkHistory` not found.")
    }

    await this.benchmarkHistoryRepository.delete(ID)
  }
}
