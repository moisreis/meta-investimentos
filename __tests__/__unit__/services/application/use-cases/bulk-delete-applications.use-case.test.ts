/**
 * @summary
 * Tests Bulk Delete Applications.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { describe, it, expect, beforeEach } from "vitest"

import { BulkDeleteApplicationsUseCase } from "@/services/application/use-cases/bulk-delete-applications.use-case"
import { createFakeApplicationRepository } from "__tests__/__setup__/_fakes.setup"
import {
  buildApplication,
  buildEntityId,
} from "__tests__/__setup__/_factories.setup"

const FIRST_ID = "00000000-0000-0000-0000-000000000001"
const SECOND_ID = "00000000-0000-0000-0000-000000000002"
const MISSING_ID = "00000000-0000-0000-0000-000000000009"

describe("services/application/use-cases/bulk-delete-applications.use-case", () => {
  let applicationRepository: ReturnType<
    typeof createFakeApplicationRepository
  >

  beforeEach(() => {
    applicationRepository = createFakeApplicationRepository()
  })

  describe("BulkDeleteApplicationsUseCase", () => {
    describe("execute", () => {
      it("should remove every row when all applications exist", async () => {
        await applicationRepository.save(
          buildApplication({ id: buildEntityId(FIRST_ID) })
        )
        await applicationRepository.save(
          buildApplication({ id: buildEntityId(SECOND_ID) })
        )
        const useCase = new BulkDeleteApplicationsUseCase(
          applicationRepository
        )

        await useCase.execute({
          applicationIds: [FIRST_ID, SECOND_ID],
        })

        expect(
          await applicationRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).toBeNull()
        expect(
          await applicationRepository.findById(
            buildEntityId(SECOND_ID)
          )
        ).toBeNull()
      })

      it("should remove only the existing rows when an id is missing", async () => {
        await applicationRepository.save(
          buildApplication({ id: buildEntityId(FIRST_ID) })
        )
        await applicationRepository.save(
          buildApplication({ id: buildEntityId(SECOND_ID) })
        )
        const useCase = new BulkDeleteApplicationsUseCase(
          applicationRepository
        )

        await useCase.execute({
          applicationIds: [SECOND_ID, MISSING_ID],
        })

        expect(
          await applicationRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).not.toBeNull()
        expect(
          await applicationRepository.findById(
            buildEntityId(SECOND_ID)
          )
        ).toBeNull()
      })

      it("should keep every row when the id list is empty", async () => {
        await applicationRepository.save(
          buildApplication({ id: buildEntityId(FIRST_ID) })
        )
        const useCase = new BulkDeleteApplicationsUseCase(
          applicationRepository
        )

        await useCase.execute({ applicationIds: [] })

        expect(
          await applicationRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).not.toBeNull()
      })
    })
  })
})
