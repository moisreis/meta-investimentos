/**
 * @summary
 * Tests Fund Row Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToFundRow,
  ToFundRows,
} from "@/presentation/mappers/fund-row.mapper"
import type { FundResponseDTO } from "@/services/fund/dto/fund-response.dto"

const FUND: FundResponseDTO = {
  id: "fund-1",
  cnpj: "12.345.678/0001-90",
  name: "Fundo Alfa",
  administrationFee: "1.50",
  performanceFee: "10.00",
  bankId: "bank-1",
  benchmarkId: "benchmark-1",
  normId: "norm-1",
  categoryId: "category-1",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-02-01T00:00:00.000Z",
}

const FUND_ROW = {
  id: "fund-1",
  cnpj: "12.345.678/0001-90",
  name: "Fundo Alfa",
  administrationFee: "1.50",
  performanceFee: "10.00",
  bankId: "bank-1",
  benchmarkId: "benchmark-1",
  normId: "norm-1",
  categoryId: "category-1",
}

describe("presentation/mappers/fund-row.mapper", () => {
  describe("ToFundRow", () => {
    it("should project every rendered fund field", () => {
      expect(ToFundRow(FUND)).toEqual(FUND_ROW)
    })

    it("should drop the service-only timestamps", () => {
      const row = ToFundRow(FUND)

      expect(row).not.toHaveProperty("createdAt")
      expect(row).not.toHaveProperty("updatedAt")
    })

    it("should keep null fees and links as null", () => {
      const row = ToFundRow({
        ...FUND,
        administrationFee: null,
        performanceFee: null,
        benchmarkId: null,
        normId: null,
        categoryId: null,
      })

      expect(row.administrationFee).toBeNull()
      expect(row.performanceFee).toBeNull()
      expect(row.benchmarkId).toBeNull()
      expect(row.normId).toBeNull()
      expect(row.categoryId).toBeNull()
    })
  })

  describe("ToFundRows", () => {
    it("should project the fund read models in order", () => {
      const OTHER_FUND: FundResponseDTO = {
        ...FUND,
        id: "fund-2",
        name: "Fundo Beta",
      }

      expect(ToFundRows([FUND, OTHER_FUND])).toEqual([
        FUND_ROW,
        { ...FUND_ROW, id: "fund-2", name: "Fundo Beta" },
      ])
    })

    it("should return an empty list when there are no funds", () => {
      expect(ToFundRows([])).toEqual([])
    })
  })
})
