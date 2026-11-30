/**
 * @summary
 * Tests Portfolio Row Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToPortfolioRow,
  ToPortfolioRows,
} from "@/presentation/mappers/portfolio-row.mapper"
import type { PortfolioResponseDTO } from "@/services/portfolio/dto/portfolio-response.dto"

const PORTFOLIO: PortfolioResponseDTO = {
  id: "portfolio-1",
  acronym: "RF",
  name: "Renda Fixa",
  userId: "user-1",
  annualInterestRate: "0.10",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-02-01T00:00:00.000Z",
}

const PORTFOLIO_ROW = {
  id: "portfolio-1",
  acronym: "RF",
  name: "Renda Fixa",
  userId: "user-1",
  annualInterestRate: "0.10",
}

describe("presentation/mappers/portfolio-row.mapper", () => {
  describe("ToPortfolioRow", () => {
    it("should project every rendered portfolio field", () => {
      expect(ToPortfolioRow(PORTFOLIO)).toEqual(PORTFOLIO_ROW)
    })

    it("should drop the service-only timestamps", () => {
      const row = ToPortfolioRow(PORTFOLIO)

      expect(row).not.toHaveProperty("createdAt")
      expect(row).not.toHaveProperty("updatedAt")
    })
  })

  describe("ToPortfolioRows", () => {
    it("should project the portfolio read models in order", () => {
      const OTHER_PORTFOLIO: PortfolioResponseDTO = {
        ...PORTFOLIO,
        id: "portfolio-2",
        acronym: "RV",
        name: "Renda Variável",
      }

      expect(
        ToPortfolioRows([PORTFOLIO, OTHER_PORTFOLIO])
      ).toEqual([
        PORTFOLIO_ROW,
        {
          ...PORTFOLIO_ROW,
          id: "portfolio-2",
          acronym: "RV",
          name: "Renda Variável",
        },
      ])
    })

    it("should return an empty list when there are no portfolios", () => {
      expect(ToPortfolioRows([])).toEqual([])
    })
  })
})
