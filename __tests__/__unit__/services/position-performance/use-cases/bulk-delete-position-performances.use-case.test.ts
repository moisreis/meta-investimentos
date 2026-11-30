/**
 * @summary
 * Tests Bulk Delete Position Performances.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { describe, it, expect, beforeEach } from "vitest"

import { BulkDeletePositionPerformancesUseCase } from "@/services/position-performance/use-cases/bulk-delete-position-performances.use-case"
import { createFakePositionPerformanceRepository } from "__tests__/__setup__/_fakes.setup"
import {
  buildEntityId,
  buildPositionPerformance,
} from "__tests__/__setup__/_factories.setup"

const FIRST_ID = "00000000-0000-0000-0000-000000000001"
const SECOND_ID = "00000000-0000-0000-0000-000000000002"
const MISSING_ID = "00000000-0000-0000-0000-000000000009"

describe("services/position-performance/use-cases/bulk-delete-position-performances.use-case", () => {
  let positionPerformanceRepository: ReturnType<
    typeof createFakePositionPerformanceRepository
  >

  beforeEach(() => {
    positionPerformanceRepository =
      createFakePositionPerformanceRepository()
  })

  describe("BulkDeletePositionPerformancesUseCase", () => {
    describe("execute", () => {
      it("should remove every row when all performances exist", async () => {
        await positionPerformanceRepository.save(
          buildPositionPerformance({
            id: buildEntityId(FIRST_ID),
            date: new Date("2026-01-31T00:00:00.000Z"),
          })
        )
        await positionPerformanceRepository.save(
          buildPositionPerformance({
            id: buildEntityId(SECOND_ID),
            date: new Date("2026-02-28T00:00:00.000Z"),
          })
        )
        const useCase =
          new BulkDeletePositionPerformancesUseCase(
            positionPerformanceRepository
          )

        await useCase.execute({
          positionPerformanceIds: [FIRST_ID, SECOND_ID],
        })

        expect(
          await positionPerformanceRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).toBeNull()
        expect(
          await positionPerformanceRepository.findById(
            buildEntityId(SECOND_ID)
          )
        ).toBeNull()
      })

      it("should remove only the existing rows when an id is missing", async () => {
        await positionPerformanceRepository.save(
          buildPositionPerformance({
            id: buildEntityId(FIRST_ID),
            date: new Date("2026-01-31T00:00:00.000Z"),
          })
        )
        await positionPerformanceRepository.save(
          buildPositionPerformance({
            id: buildEntityId(SECOND_ID),
            date: new Date("2026-02-28T00:00:00.000Z"),
          })
        )
        const useCase =
          new BulkDeletePositionPerformancesUseCase(
            positionPerformanceRepository
          )

        await useCase.execute({
          positionPerformanceIds: [SECOND_ID, MISSING_ID],
        })

        expect(
          await positionPerformanceRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).not.toBeNull()
        expect(
          await positionPerformanceRepository.findById(
            buildEntityId(SECOND_ID)
          )
        ).toBeNull()
      })

      it("should keep every row when the id list is empty", async () => {
        await positionPerformanceRepository.save(
          buildPositionPerformance({
            id: buildEntityId(FIRST_ID),
          })
        )
        const useCase =
          new BulkDeletePositionPerformancesUseCase(
            positionPerformanceRepository
          )

        await useCase.execute({ positionPerformanceIds: [] })

        expect(
          await positionPerformanceRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).not.toBeNull()
      })
    })
  })
})
