/**
 * @summary
 * Tests the position weight presentation row mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToPositionWeightRow,
  ToPositionWeightRows,
} from "@/presentation/mappers/position-weight-row.mapper"
import type { PositionWeightResponseDTO } from "@/services/position/dto/position-weight-response.dto"

const DTO: PositionWeightResponseDTO = {
  positionId: "position-1",
  portfolioId: "portfolio-1",
  fundId: "fund-1",
  weight: "90.00",
  investedValue: "90000.50",
}

describe("presentation/mappers/position-weight-row.mapper", () => {
  describe("ToPositionWeightRow", () => {
    it("should copy the five weight fields onto the row", () => {
      expect(ToPositionWeightRow(DTO)).toEqual({
        positionId: "position-1",
        portfolioId: "portfolio-1",
        fundId: "fund-1",
        weight: "90.00",
        investedValue: "90000.50",
      })
    })

    it("should keep a negative invested value as a decimal string", () => {
      const row = ToPositionWeightRow({
        ...DTO,
        weight: "12.5",
        investedValue: "-1500.75",
      })

      expect(row.weight).toBe("12.5")
      expect(row.investedValue).toBe("-1500.75")
    })
  })

  describe("ToPositionWeightRows", () => {
    it("should project every read model in order", () => {
      const second: PositionWeightResponseDTO = {
        ...DTO,
        positionId: "position-2",
        fundId: "fund-2",
        weight: "10.00",
        investedValue: "10000",
      }

      expect(ToPositionWeightRows([DTO, second])).toEqual([
        {
          positionId: "position-1",
          portfolioId: "portfolio-1",
          fundId: "fund-1",
          weight: "90.00",
          investedValue: "90000.50",
        },
        {
          positionId: "position-2",
          portfolioId: "portfolio-1",
          fundId: "fund-2",
          weight: "10.00",
          investedValue: "10000",
        },
      ])
    })

    it("should return an empty array when there are no read models", () => {
      expect(ToPositionWeightRows([])).toEqual([])
    })
  })
})
