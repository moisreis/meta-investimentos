/**
 * @summary
 * Tests Portfolio Performance Row Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToPortfolioPerformanceRow,
  ToPortfolioPerformanceRows,
} from "@/presentation/mappers/portfolio-performance-row.mapper"
import type { PortfolioPerformanceResponseDTO } from "@/services/portfolio-performance/dto/portfolio-performance-response.dto"

const PERFORMANCE: PortfolioPerformanceResponseDTO = {
  id: "performance-1",
  portfolioId: "portfolio-1",
  date: "2026-03-10",
  quotasHeld: "125.500000",
  patrimony: "105000.00",
  applicationTotal: "100000.00",
  redemptionTotal: "0.00",
  cashFlowNet: "100000.00",
  earnings: "5000.00",
  returnDaily: "0.50",
  returnMonthly: "1.25",
  returnYearly: "12.00",
  returnLast12m: "11.75",
  target: "10.00",
  cumulativeTarget: "10.00",
  inflationSpread: "2.00",
  riskFreeSpread: "1.00",
  marketSpread: "0.50",
  createdAt: "2026-03-11T00:00:00.000Z",
}

const PERFORMANCE_ROW = {
  id: "performance-1",
  portfolioId: "portfolio-1",
  date: "2026-03-10",
  quotasHeld: "125.500000",
  patrimony: "105000.00",
  earnings: "5000.00",
  returnDaily: "0.50",
  returnMonthly: "1.25",
}

describe("presentation/mappers/portfolio-performance-row.mapper", () => {
  describe("ToPortfolioPerformanceRow", () => {
    it("should project every rendered performance field", () => {
      expect(ToPortfolioPerformanceRow(PERFORMANCE)).toEqual(
        PERFORMANCE_ROW
      )
    })

    it("should drop the service-only performance fields", () => {
      const row = ToPortfolioPerformanceRow(PERFORMANCE)

      expect(row).not.toHaveProperty("applicationTotal")
      expect(row).not.toHaveProperty("cashFlowNet")
      expect(row).not.toHaveProperty("returnYearly")
      expect(row).not.toHaveProperty("createdAt")
      expect(Object.keys(row)).toHaveLength(8)
    })

    it("should keep a null monthly return as null", () => {
      const row = ToPortfolioPerformanceRow({
        ...PERFORMANCE,
        returnMonthly: null,
      })

      expect(row.returnMonthly).toBeNull()
    })
  })

  describe("ToPortfolioPerformanceRows", () => {
    it("should project the performance read models in order", () => {
      const otherPerformance: PortfolioPerformanceResponseDTO = {
        ...PERFORMANCE,
        id: "performance-2",
        date: "2026-03-11",
        returnMonthly: null,
      }

      expect(
        ToPortfolioPerformanceRows([
          PERFORMANCE,
          otherPerformance,
        ])
      ).toEqual([
        PERFORMANCE_ROW,
        {
          ...PERFORMANCE_ROW,
          id: "performance-2",
          date: "2026-03-11",
          returnMonthly: null,
        },
      ])
    })

    it("should return an empty list when there are no snapshots", () => {
      expect(ToPortfolioPerformanceRows([])).toEqual([])
    })
  })
})
