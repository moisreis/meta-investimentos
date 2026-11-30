/**
 * @summary
 * Tests Portfolio Option Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import { BuildPortfolioOptions } from "@/presentation/mappers/portfolio-option.mapper"
import type { PortfolioRow } from "@/presentation/types/portfolio-row.types"

const PORTFOLIO: PortfolioRow = {
  id: "portfolio-1",
  acronym: "RF",
  name: "Renda Fixa",
  userId: "user-1",
  annualInterestRate: "0.10",
}

describe("presentation/mappers/portfolio-option.mapper", () => {
  describe("BuildPortfolioOptions", () => {
    it("should derive an option whose description is the acronym", () => {
      expect(BuildPortfolioOptions([PORTFOLIO])).toEqual([
        {
          id: "portfolio-1",
          name: "Renda Fixa",
          description: "RF",
        },
      ])
    })

    it("should order the options by name", () => {
      const portfolios: PortfolioRow[] = [
        { ...PORTFOLIO, id: "portfolio-3", name: "Zebra" },
        { ...PORTFOLIO, id: "portfolio-2", name: "Água" },
        PORTFOLIO,
      ]

      const options = BuildPortfolioOptions(portfolios)

      expect(options.map((option) => option.name)).toEqual([
        "Água",
        "Renda Fixa",
        "Zebra",
      ])
      expect(options.map((option) => option.id)).toEqual([
        "portfolio-2",
        "portfolio-1",
        "portfolio-3",
      ])
    })

    it("should not reorder the given portfolios", () => {
      const portfolios: PortfolioRow[] = [
        { ...PORTFOLIO, id: "portfolio-2", name: "Água" },
        PORTFOLIO,
      ]

      BuildPortfolioOptions(portfolios)

      expect(
        portfolios.map((portfolio) => portfolio.id)
      ).toEqual(["portfolio-2", "portfolio-1"])
    })

    it("should return no options for an empty portfolio list", () => {
      expect(BuildPortfolioOptions([])).toEqual([])
    })
  })
})
