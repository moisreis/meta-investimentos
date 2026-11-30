/**
 * @summary
 * Tests Bulk Delete Positions.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { describe, it, expect, beforeEach } from "vitest"

import { BulkDeletePositionsUseCase } from "@/services/position/use-cases/bulk-delete-positions.use-case"
import { createFakePositionRepository } from "__tests__/__setup__/_fakes.setup"
import {
  buildEntityId,
  buildPosition,
} from "__tests__/__setup__/_factories.setup"

const FIRST_ID = "00000000-0000-0000-0000-000000000001"
const SECOND_ID = "00000000-0000-0000-0000-000000000002"
const MISSING_ID = "00000000-0000-0000-0000-000000000009"

describe("services/position/use-cases/bulk-delete-positions.use-case", () => {
  let positionRepository: ReturnType<
    typeof createFakePositionRepository
  >

  beforeEach(() => {
    positionRepository = createFakePositionRepository()
  })

  describe("BulkDeletePositionsUseCase", () => {
    describe("execute", () => {
      it("should remove every row when all positions exist", async () => {
        await positionRepository.save(
          buildPosition({
            id: buildEntityId(FIRST_ID),
            fundId: buildEntityId("fund-1"),
          })
        )
        await positionRepository.save(
          buildPosition({
            id: buildEntityId(SECOND_ID),
            fundId: buildEntityId("fund-2"),
          })
        )
        const useCase = new BulkDeletePositionsUseCase(
          positionRepository
        )

        await useCase.execute({
          positionIds: [FIRST_ID, SECOND_ID],
        })

        expect(
          await positionRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).toBeNull()
        expect(
          await positionRepository.findById(
            buildEntityId(SECOND_ID)
          )
        ).toBeNull()
      })

      it("should remove only the existing rows when an id is missing", async () => {
        await positionRepository.save(
          buildPosition({
            id: buildEntityId(FIRST_ID),
            fundId: buildEntityId("fund-1"),
          })
        )
        await positionRepository.save(
          buildPosition({
            id: buildEntityId(SECOND_ID),
            fundId: buildEntityId("fund-2"),
          })
        )
        const useCase = new BulkDeletePositionsUseCase(
          positionRepository
        )

        await useCase.execute({
          positionIds: [SECOND_ID, MISSING_ID],
        })

        expect(
          await positionRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).not.toBeNull()
        expect(
          await positionRepository.findById(
            buildEntityId(SECOND_ID)
          )
        ).toBeNull()
      })

      it("should keep every row when the id list is empty", async () => {
        await positionRepository.save(
          buildPosition({ id: buildEntityId(FIRST_ID) })
        )
        const useCase = new BulkDeletePositionsUseCase(
          positionRepository
        )

        await useCase.execute({ positionIds: [] })

        expect(
          await positionRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).not.toBeNull()
      })
    })
  })
})
