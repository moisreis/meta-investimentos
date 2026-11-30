/**
 * @summary
 * Describes Position Performance Calculate Job.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { CreatePerformanceCalculationJobStore } from "@/presentation/parts/jobs/shared-performance-calculation-job.store"

import type { PositionPerformanceCalculationProgress } from "../types/position-performance-list.types"

interface PositionCalculationJobInput {
  positionCount: number
  daysTotal: number
}

// In-memory position performance calculation jobs
// shared by the server actions of the position
// performance registry. The store base owns the snapshot
// lifecycle.
const STORE = CreatePerformanceCalculationJobStore<
  PositionPerformanceCalculationProgress,
  PositionCalculationJobInput
>((id, input) => ({
  id,
  status: "running",
  positionCount: input.positionCount,
  daysTotal: input.daysTotal,
  calculated: 0,
  skipped: 0,
  error: null,
  completedAt: null,
}))

/**
 * @summary
 * Creates a running position performance calculation job.
 *
 * @remarks
 * Registers the job in the in-memory store and prunes the
 * finished jobs that exceed the time-to-live.
 *
 * @param input - The plan totals.
 *
 * @returns The id of the created job.
 *
 * @example
 * const JOB_ID = createPositionPerformanceCalculationJob({
 *   positionCount: 2,
 *   daysTotal: 30,
 * });
 */
export function createPositionPerformanceCalculationJob(
  input: PositionCalculationJobInput
): string {
  return STORE.create(input)
}

/**
 * @summary
 * Returns a position performance calculation job snapshot.
 *
 * @param id - The id of the job to read.
 *
 * @returns The job snapshot, or `null`.
 *
 * @example
 * const JOB = getPositionPerformanceCalculationJob(JOB_ID);
 */
export function getPositionPerformanceCalculationJob(
  id: string
): PositionPerformanceCalculationProgress | null {
  return STORE.get(id)
}

/**
 * @summary
 * Updates the running counters of a calculation job.
 *
 * @param id - The id of the job to update.
 * @param patch - The partial counters to write.
 *
 * @example
 * updatePositionPerformanceCalculationJob(JOB_ID, {
 *   calculated: 1,
 *   skipped: 2,
 * });
 */
export function updatePositionPerformanceCalculationJob(
  id: string,
  patch: Partial<
    Pick<
      PositionPerformanceCalculationProgress,
      "calculated" | "skipped"
    >
  >
): void {
  STORE.update(id, patch)
}

/**
 * @summary
 * Marks a position performance calculation job as finished.
 *
 * @remarks
 * Writes the terminal status, an optional error message, and
 * the completion timestamp used by the pruner.
 *
 * @param id - The id of the job to complete.
 * @param status - The terminal status.
 * @param error - The error message when status is error.
 *
 * @example
 * completePositionPerformanceCalculationJob(JOB_ID, "success");
 */
export function completePositionPerformanceCalculationJob(
  id: string,
  status: "success" | "error",
  error: string | null = null
): void {
  STORE.complete(id, status, error)
}
