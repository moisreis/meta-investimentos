/**
 * @summary
 * Tests Bulk Delete Withdrawals.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { describe, it, expect, beforeEach } from "vitest"

import { BulkDeleteWithdrawalsUseCase } from "@/services/withdrawal/use-cases/bulk-delete-withdrawals.use-case"
import { createFakeWithdrawalRepository } from "__tests__/__setup__/_fakes.setup"
import {
  buildEntityId,
  buildWithdrawal,
} from "__tests__/__setup__/_factories.setup"

const FIRST_ID = "00000000-0000-0000-0000-000000000001"
const SECOND_ID = "00000000-0000-0000-0000-000000000002"
const MISSING_ID = "00000000-0000-0000-0000-000000000009"

describe("services/withdrawal/use-cases/bulk-delete-withdrawals.use-case", () => {
  let withdrawalRepository: ReturnType<
    typeof createFakeWithdrawalRepository
  >

  beforeEach(() => {
    withdrawalRepository = createFakeWithdrawalRepository()
  })

  describe("BulkDeleteWithdrawalsUseCase", () => {
    describe("execute", () => {
      it("should remove every row when all withdrawals exist", async () => {
        await withdrawalRepository.save(
          buildWithdrawal({ id: buildEntityId(FIRST_ID) })
        )
        await withdrawalRepository.save(
          buildWithdrawal({ id: buildEntityId(SECOND_ID) })
        )
        const useCase = new BulkDeleteWithdrawalsUseCase(
          withdrawalRepository
        )

        await useCase.execute({
          withdrawalIds: [FIRST_ID, SECOND_ID],
        })

        expect(
          await withdrawalRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).toBeNull()
        expect(
          await withdrawalRepository.findById(
            buildEntityId(SECOND_ID)
          )
        ).toBeNull()
      })

      it("should remove only the existing rows when an id is missing", async () => {
        await withdrawalRepository.save(
          buildWithdrawal({ id: buildEntityId(FIRST_ID) })
        )
        await withdrawalRepository.save(
          buildWithdrawal({ id: buildEntityId(SECOND_ID) })
        )
        const useCase = new BulkDeleteWithdrawalsUseCase(
          withdrawalRepository
        )

        await useCase.execute({
          withdrawalIds: [SECOND_ID, MISSING_ID],
        })

        expect(
          await withdrawalRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).not.toBeNull()
        expect(
          await withdrawalRepository.findById(
            buildEntityId(SECOND_ID)
          )
        ).toBeNull()
      })

      it("should keep every row when the id list is empty", async () => {
        await withdrawalRepository.save(
          buildWithdrawal({ id: buildEntityId(FIRST_ID) })
        )
        const useCase = new BulkDeleteWithdrawalsUseCase(
          withdrawalRepository
        )

        await useCase.execute({ withdrawalIds: [] })

        expect(
          await withdrawalRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).not.toBeNull()
      })
    })
  })
})
