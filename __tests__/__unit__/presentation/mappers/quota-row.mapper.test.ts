/**
 * @summary
 * Tests the quota presentation row mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToQuotaRow,
  ToQuotaRows,
} from "@/presentation/mappers/quota-row.mapper"
import type { QuotaResponseDTO } from "@/services/quota/dto/quota-response.dto"

const DTO: QuotaResponseDTO = {
  id: "quota-1",
  fundId: "fund-1",
  date: "2026-03-31T00:00:00.000Z",
  price: "12.3456",
  createdAt: "2026-04-01T08:15:00.000Z",
}

describe("presentation/mappers/quota-row.mapper", () => {
  describe("ToQuotaRow", () => {
    it("should project the four rendered fields onto the quota row", () => {
      expect(ToQuotaRow(DTO)).toEqual({
        id: "quota-1",
        fundId: "fund-1",
        date: "2026-03-31T00:00:00.000Z",
        price: "12.3456",
      })
    })

    it("should drop the creation timestamp", () => {
      expect(ToQuotaRow(DTO)).not.toHaveProperty("createdAt")
    })
  })

  describe("ToQuotaRows", () => {
    it("should project every read model in order", () => {
      const second: QuotaResponseDTO = {
        ...DTO,
        id: "quota-2",
        date: "2026-04-30T00:00:00.000Z",
        price: "13",
      }

      expect(ToQuotaRows([DTO, second])).toEqual([
        {
          id: "quota-1",
          fundId: "fund-1",
          date: "2026-03-31T00:00:00.000Z",
          price: "12.3456",
        },
        {
          id: "quota-2",
          fundId: "fund-1",
          date: "2026-04-30T00:00:00.000Z",
          price: "13",
        },
      ])
    })

    it("should return an empty array when there are no read models", () => {
      expect(ToQuotaRows([])).toEqual([])
    })
  })
})
