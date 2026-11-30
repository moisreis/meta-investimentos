/**
 * @summary
 * Tests the withdrawal presentation row mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToWithdrawalRow,
  ToWithdrawalRows,
} from "@/presentation/mappers/withdrawal-row.mapper"
import type { WithdrawalResponseDTO } from "@/services/withdrawal/dto/withdrawal-response.dto"

const DTO: WithdrawalResponseDTO = {
  id: "withdrawal-1",
  positionId: "position-1",
  date: "2026-03-31T00:00:00.000Z",
  amount: "1000.0000",
  quotas: "100.000000",
  quotaValue: "10.0000",
  reversedAt: null,
  reversedByUserId: null,
  createdAt: "2026-04-01T08:15:00.000Z",
  updatedAt: "2026-04-01T08:15:00.000Z",
}

describe("presentation/mappers/withdrawal-row.mapper", () => {
  describe("ToWithdrawalRow", () => {
    it("should project the seven rendered fields onto the withdrawal row", () => {
      expect(ToWithdrawalRow(DTO)).toEqual({
        id: "withdrawal-1",
        positionId: "position-1",
        date: "2026-03-31T00:00:00.000Z",
        amount: "1000.0000",
        quotas: "100.000000",
        quotaValue: "10.0000",
        reversedAt: null,
      })
    })

    it("should drop the reversal user and the audit timestamps", () => {
      const row = ToWithdrawalRow(DTO)

      expect(row).not.toHaveProperty("reversedByUserId")
      expect(row).not.toHaveProperty("createdAt")
      expect(row).not.toHaveProperty("updatedAt")
    })

    it("should preserve a reversal timestamp when the withdrawal was reversed", () => {
      const row = ToWithdrawalRow({
        ...DTO,
        reversedAt: "2026-04-02T10:00:00.000Z",
        reversedByUserId: "user-1",
      })

      expect(row.reversedAt).toBe("2026-04-02T10:00:00.000Z")
    })
  })

  describe("ToWithdrawalRows", () => {
    it("should project every read model in order", () => {
      const second: WithdrawalResponseDTO = {
        ...DTO,
        id: "withdrawal-2",
        positionId: "position-2",
        date: "2026-04-30T00:00:00.000Z",
        amount: "250",
        quotas: "25",
        quotaValue: "10.0000",
      }

      expect(ToWithdrawalRows([DTO, second])).toEqual([
        {
          id: "withdrawal-1",
          positionId: "position-1",
          date: "2026-03-31T00:00:00.000Z",
          amount: "1000.0000",
          quotas: "100.000000",
          quotaValue: "10.0000",
          reversedAt: null,
        },
        {
          id: "withdrawal-2",
          positionId: "position-2",
          date: "2026-04-30T00:00:00.000Z",
          amount: "250",
          quotas: "25",
          quotaValue: "10.0000",
          reversedAt: null,
        },
      ])
    })

    it("should return an empty array when there are no read models", () => {
      expect(ToWithdrawalRows([])).toEqual([])
    })
  })
})
