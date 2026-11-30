/**
 * @summary
 * Tests Sum Money.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { describe, it, expect } from "vitest"
import { SumMoney, SumQuotas } from "@/lib/money/sum-money"

describe("lib/money/sum-money", () => {
  describe("SumMoney", () => {
    it("should sum money at 2 decimal places", () => {
      const result = SumMoney(["10,10", "0,20"])

      expect(result).toBe("10.30")
    })

    it("should return 0 for empty array", () => {
      const result = SumMoney([])

      expect(result).toBe("0.00")
    })

    it("should handle BRL thousand separators", () => {
      const result = SumMoney(["1.000,00", "500,50"])

      expect(result).toBe("1500.50")
    })

    it("should handle negative values", () => {
      const result = SumMoney(["100,00", "-30,50"])

      expect(result).toBe("69.50")
    })

    it("should handle trailing comma", () => {
      const result = SumMoney(["1000,", "500,50"])

      expect(result).toBe("1500.50")
    })
  })

  describe("SumQuotas", () => {
    it("should sum quota values at 6 decimal places", () => {
      const result = SumQuotas(["10,123456", "5,123456"])

      expect(result).toBe("15.246912")
    })

    it("should return 0 for empty array", () => {
      const result = SumQuotas([])

      expect(result).toBe("0.000000")
    })

    it("should handle large numbers", () => {
      const result = SumQuotas([
        "225825,142804",
        "200000,000000",
      ])

      expect(result).toBe("425825.142804")
    })

    it("should handle mixed valid and invalid", () => {
      const result = SumQuotas(["10,000000", "abc", "5,000000"])

      expect(result).toBe("15.000000")
    })

    it("should handle negative values", () => {
      const result = SumQuotas(["100,000000", "-30,500000"])

      expect(result).toBe("69.500000")
    })
  })
})
