/**
 * @summary
 * Tests Portfolio Holding Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { describe, expect, it } from "vitest"

import { BuildPortfolioHoldings } from "@/services/portfolio/mappers/portfolio-holding.mapper"

const FUNDS = [
  {
    id: "fund-1",
    cnpj: "00000000000191",
    name: "Fund One",
    administrationFee: null,
    performanceFee: null,
    bankId: "bank-1",
    benchmarkId: "benchmark-1",
    normId: null,
    categoryId: null,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "fund-2",
    cnpj: "00000000000192",
    name: "Fund Two",
    administrationFee: null,
    performanceFee: null,
    bankId: "bank-missing",
    benchmarkId: null,
    normId: null,
    categoryId: null,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
]

const BANKS = [
  {
    id: "bank-1",
    code: "001",
    name: "Bank One",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
]

const BENCHMARKS = [
  {
    id: "benchmark-1",
    acronym: "CDI",
    name: "CDI",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
]

function weight(fundId: string, positionId: string) {
  return {
    positionId,
    portfolioId: "portfolio-1",
    fundId,
    weight: "50",
    investedValue: "100.0000",
  }
}

describe("services/portfolio/mappers/portfolio-holding.mapper", () => {
  it("should join the fund, bank and benchmark names", () => {
    const [holding] = BuildPortfolioHoldings(
      [weight("fund-1", "position-1")],
      FUNDS,
      BANKS,
      BENCHMARKS
    )

    expect(holding).toEqual({
      positionId: "position-1",
      fundId: "fund-1",
      fundName: "Fund One",
      bankId: "bank-1",
      bankName: "Bank One",
      bankCode: "001",
      benchmarkId: "benchmark-1",
      benchmarkName: "CDI",
      weight: "50",
      investedValue: "100.0000",
    })
  })

  it("should keep a holding whose fund has no benchmark", () => {
    const holdings = BuildPortfolioHoldings(
      [weight("fund-1", "position-1")],
      FUNDS,
      BANKS,
      []
    )

    expect(holdings[0]?.benchmarkName).toBeNull()
  })

  it("should drop a row whose fund or bank is missing", () => {
    expect(
      BuildPortfolioHoldings(
        [
          weight("fund-missing", "position-1"),
          weight("fund-2", "position-2"),
        ],
        FUNDS,
        BANKS,
        BENCHMARKS
      )
    ).toEqual([])
  })

  it("should keep the order of the weight rows", () => {
    const holdings = BuildPortfolioHoldings(
      [
        weight("fund-1", "position-2"),
        weight("fund-1", "position-1"),
      ],
      FUNDS,
      BANKS,
      BENCHMARKS
    )

    expect(
      holdings.map((holding) => holding.positionId)
    ).toEqual(["position-2", "position-1"])
  })
})
