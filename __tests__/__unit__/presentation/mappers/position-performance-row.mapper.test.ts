/**
 * @summary
 * Tests the position performance presentation row mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToPositionPerformanceRow,
  ToPositionPerformanceRows,
} from "@/presentation/mappers/position-performance-row.mapper"
import type { PositionPerformanceResponseDTO } from "@/services/position-performance/dto/position-performance-response.dto"

const DTO: PositionPerformanceResponseDTO = {
  id: "performance-1",
  positionId: "position-1",
  date: "2026-03-31T00:00:00.000Z",
  quotasHeld: "1234.567891",
  patrimony: "75000.25",
  applicationTotal: "60000",
  redemptionTotal: "12500.5",
  cashFlowNet: "47500.5",
  earnings: "27500.25",
  returnDaily: "0.75",
  returnMonthly: "1.25",
  returnYearly: "12.4",
  returnLast12m: "-3.6",
  allocation: "45.5",
  createdAt: "2026-04-01T08:15:00.000Z",
}

describe("presentation/mappers/position-performance-row.mapper", () => {
  describe("ToPositionPerformanceRow", () => {
    it("should project the six rendered fields onto the position performance row", () => {
      expect(ToPositionPerformanceRow(DTO)).toEqual({
        id: "performance-1",
        positionId: "position-1",
        date: "2026-03-31T00:00:00.000Z",
        quotasHeld: "1234.567891",
        patrimony: "75000.25",
        returnDaily: "0.75",
      })
    })

    it("should drop the service-only totals, returns, allocation and timestamp", () => {
      const row = ToPositionPerformanceRow(DTO)

      expect(row).not.toHaveProperty("applicationTotal")
      expect(row).not.toHaveProperty("redemptionTotal")
      expect(row).not.toHaveProperty("cashFlowNet")
      expect(row).not.toHaveProperty("earnings")
      expect(row).not.toHaveProperty("returnMonthly")
      expect(row).not.toHaveProperty("returnYearly")
      expect(row).not.toHaveProperty("returnLast12m")
      expect(row).not.toHaveProperty("allocation")
      expect(row).not.toHaveProperty("createdAt")
    })

    it("should keep a negative daily return as a decimal string", () => {
      const row = ToPositionPerformanceRow({
        ...DTO,
        returnDaily: "-2.35",
      })

      expect(row.returnDaily).toBe("-2.35")
    })
  })

  describe("ToPositionPerformanceRows", () => {
    it("should project every read model in order", () => {
      const second: PositionPerformanceResponseDTO = {
        ...DTO,
        id: "performance-2",
        positionId: "position-2",
        date: "2026-04-30T00:00:00.000Z",
        quotasHeld: "800",
        patrimony: "40000",
        returnDaily: "-1.2",
      }

      expect(ToPositionPerformanceRows([DTO, second])).toEqual([
        {
          id: "performance-1",
          positionId: "position-1",
          date: "2026-03-31T00:00:00.000Z",
          quotasHeld: "1234.567891",
          patrimony: "75000.25",
          returnDaily: "0.75",
        },
        {
          id: "performance-2",
          positionId: "position-2",
          date: "2026-04-30T00:00:00.000Z",
          quotasHeld: "800",
          patrimony: "40000",
          returnDaily: "-1.2",
        },
      ])
    })

    it("should return an empty array when there are no read models", () => {
      expect(ToPositionPerformanceRows([])).toEqual([])
    })
  })
})
