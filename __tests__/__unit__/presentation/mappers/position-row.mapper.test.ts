/**
 * @summary
 * Tests the position presentation row mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToPositionRow,
  ToPositionRows,
} from "@/presentation/mappers/position-row.mapper"
import type { PositionResponseDTO } from "@/services/position/dto/position-response.dto"

const DTO: PositionResponseDTO = {
  id: "position-1",
  portfolioId: "portfolio-1",
  fundId: "fund-1",
  initialBalance: "10000.50",
  initialBalanceDate: "2026-01-05T00:00:00.000Z",
  allocation: "25.5",
  version: 3,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-02-01T12:30:00.000Z",
}

describe("presentation/mappers/position-row.mapper", () => {
  describe("ToPositionRow", () => {
    it("should copy every position read model field onto the row", () => {
      expect(ToPositionRow(DTO)).toEqual({
        id: "position-1",
        portfolioId: "portfolio-1",
        fundId: "fund-1",
        initialBalance: "10000.50",
        allocation: "25.5",
        initialBalanceDate: "2026-01-05T00:00:00.000Z",
        version: 3,
        updatedAt: "2026-02-01T12:30:00.000Z",
        createdAt: "2026-01-01T00:00:00.000Z",
      })
    })

    it("should preserve a null initial balance and initial balance date", () => {
      const row = ToPositionRow({
        ...DTO,
        initialBalance: null,
        initialBalanceDate: null,
      })

      expect(row.initialBalance).toBeNull()
      expect(row.initialBalanceDate).toBeNull()
    })
  })

  describe("ToPositionRows", () => {
    it("should project every read model in order", () => {
      const second: PositionResponseDTO = {
        ...DTO,
        id: "position-2",
        portfolioId: "portfolio-2",
        fundId: "fund-2",
        initialBalance: null,
        initialBalanceDate: null,
        allocation: "0",
        version: 1,
      }

      expect(ToPositionRows([DTO, second])).toEqual([
        {
          id: "position-1",
          portfolioId: "portfolio-1",
          fundId: "fund-1",
          initialBalance: "10000.50",
          allocation: "25.5",
          initialBalanceDate: "2026-01-05T00:00:00.000Z",
          version: 3,
          updatedAt: "2026-02-01T12:30:00.000Z",
          createdAt: "2026-01-01T00:00:00.000Z",
        },
        {
          id: "position-2",
          portfolioId: "portfolio-2",
          fundId: "fund-2",
          initialBalance: null,
          allocation: "0",
          initialBalanceDate: null,
          version: 1,
          updatedAt: "2026-02-01T12:30:00.000Z",
          createdAt: "2026-01-01T00:00:00.000Z",
        },
      ])
    })

    it("should return an empty array when there are no read models", () => {
      expect(ToPositionRows([])).toEqual([])
    })
  })
})
