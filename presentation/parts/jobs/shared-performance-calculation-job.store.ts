/**
 * @summary
 * Provides the Shared Performance Calculation Job Store.
 *
 * @remarks
 * Both performance registries keep their calculation jobs in
 * memory while the client polls a progress action. The shape of a
 * snapshot, the counters and the prune window are the same; only
 * the count field and the initial snapshot differ, so the route
 * supplies those when it creates its store.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Fields shared by every performance calculation snapshot.
interface SharedPerformanceJobProgress {
  id: string
  status: "running" | "success" | "error"
  daysTotal: number
  calculated: number
  skipped: number
  error: string | null
  completedAt: number | null
}

// Running counters published by the calculation loop.
interface PerformanceCalculationJobCounters {
  calculated: number
  skipped: number
}

// The four operations a route job store exposes.
interface SharedPerformanceJobStore<
  TProgress extends SharedPerformanceJobProgress,
  TInput,
> {
  create: (input: TInput) => string
  get: (id: string) => TProgress | null
  update: (
    id: string,
    patch: Partial<PerformanceCalculationJobCounters>
  ) => void
  complete: (
    id: string,
    status: "success" | "error",
    error?: string | null
  ) => void
}

// How long a finished job stays readable before pruning.
const JOB_TTL_MS = 10 * 60 * 1000

/**
 * @summary
 * Creates an in-memory store for one performance route.
 *
 * @param build - Builds the route's initial job snapshot.
 *
 * @returns The store's create, get, update and complete operations.
 *
 * @example
 * const STORE = CreatePerformanceCalculationJobStore(
 *   (id, input) => ({
 *     id,
 *     status: "running",
 *     portfolioCount: input.portfolioCount,
 *     daysTotal: input.daysTotal,
 *     calculated: 0,
 *     skipped: 0,
 *     error: null,
 *     completedAt: null,
 *   })
 * )
 */
function CreatePerformanceCalculationJobStore<
  TProgress extends SharedPerformanceJobProgress,
  TInput,
>(
  build: (id: string, input: TInput) => TProgress
): SharedPerformanceJobStore<TProgress, TInput> {
  const JOBS = new Map<string, TProgress>()

  // Removes the finished jobs that exceeded the time-to-live.
  function prune(): void {
    const NOW = Date.now()

    for (const [id, job] of JOBS) {
      if (
        job.completedAt !== null &&
        NOW - job.completedAt > JOB_TTL_MS
      ) {
        JOBS.delete(id)
      }
    }
  }

  return {
    create(input) {
      prune()

      const ID = crypto.randomUUID()

      JOBS.set(ID, build(ID, input))

      return ID
    },
    get(id) {
      return JOBS.get(id) ?? null
    },
    update(id, patch) {
      const JOB = JOBS.get(id)

      if (!JOB) return

      JOBS.set(id, { ...JOB, ...patch })
    },
    complete(id, status, error = null) {
      const JOB = JOBS.get(id)

      if (!JOB) return

      JOBS.set(id, {
        ...JOB,
        status,
        error,
        completedAt: Date.now(),
      })
    },
  }
}

export { CreatePerformanceCalculationJobStore }
