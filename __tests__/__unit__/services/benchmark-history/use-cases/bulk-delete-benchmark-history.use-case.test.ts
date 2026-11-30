/**
 * @summary
 * Tests Bulk Delete Benchmark History.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { describe, it, expect, beforeEach } from "vitest"

import { BulkDeleteBenchmarkHistoryUseCase } from "@/services/benchmark-history/use-cases/bulk-delete-benchmark-history.use-case"
import { createFakeBenchmarkHistoryRepository } from "__tests__/__setup__/_fakes.setup"
import {
  buildBenchmarkHistory,
  buildEntityId,
} from "__tests__/__setup__/_factories.setup"

const FIRST_ID = "00000000-0000-0000-0000-000000000001"
const SECOND_ID = "00000000-0000-0000-0000-000000000002"
const MISSING_ID = "00000000-0000-0000-0000-000000000009"

describe("services/benchmark-history/use-cases/bulk-delete-benchmark-history.use-case", () => {
  let benchmarkHistoryRepository: ReturnType<
    typeof createFakeBenchmarkHistoryRepository
  >

  beforeEach(() => {
    benchmarkHistoryRepository =
      createFakeBenchmarkHistoryRepository()
  })

  describe("BulkDeleteBenchmarkHistoryUseCase", () => {
    describe("execute", () => {
      it("should remove every row when all entries exist", async () => {
        await benchmarkHistoryRepository.save(
          buildBenchmarkHistory({
            id: buildEntityId(FIRST_ID),
            date: new Date("2026-01-01T00:00:00.000Z"),
          })
        )
        await benchmarkHistoryRepository.save(
          buildBenchmarkHistory({
            id: buildEntityId(SECOND_ID),
            date: new Date("2026-02-01T00:00:00.000Z"),
          })
        )
        const useCase = new BulkDeleteBenchmarkHistoryUseCase(
          benchmarkHistoryRepository
        )

        await useCase.execute({
          benchmarkHistoryIds: [FIRST_ID, SECOND_ID],
        })

        expect(
          await benchmarkHistoryRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).toBeNull()
        expect(
          await benchmarkHistoryRepository.findById(
            buildEntityId(SECOND_ID)
          )
        ).toBeNull()
      })

      it("should remove only the existing rows when an id is missing", async () => {
        await benchmarkHistoryRepository.save(
          buildBenchmarkHistory({
            id: buildEntityId(FIRST_ID),
            date: new Date("2026-01-01T00:00:00.000Z"),
          })
        )
        await benchmarkHistoryRepository.save(
          buildBenchmarkHistory({
            id: buildEntityId(SECOND_ID),
            date: new Date("2026-02-01T00:00:00.000Z"),
          })
        )
        const useCase = new BulkDeleteBenchmarkHistoryUseCase(
          benchmarkHistoryRepository
        )

        await useCase.execute({
          benchmarkHistoryIds: [SECOND_ID, MISSING_ID],
        })

        expect(
          await benchmarkHistoryRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).not.toBeNull()
        expect(
          await benchmarkHistoryRepository.findById(
            buildEntityId(SECOND_ID)
          )
        ).toBeNull()
      })

      it("should keep every row when the id list is empty", async () => {
        await benchmarkHistoryRepository.save(
          buildBenchmarkHistory({ id: buildEntityId(FIRST_ID) })
        )
        const useCase = new BulkDeleteBenchmarkHistoryUseCase(
          benchmarkHistoryRepository
        )

        await useCase.execute({ benchmarkHistoryIds: [] })

        expect(
          await benchmarkHistoryRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).not.toBeNull()
      })
    })
  })
})
