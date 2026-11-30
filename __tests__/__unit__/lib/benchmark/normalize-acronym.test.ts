/**
 * @summary
 * Tests Normalize Acronym.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { describe, it, expect } from "vitest"

import { NormalizeAcronym } from "@/lib/benchmark/normalize-acronym"

describe("lib/benchmark/normalize-acronym", () => {
  describe("NormalizeAcronym", () => {
    it("should uppercase and trim the value", () => {
      expect(NormalizeAcronym("  ima-geral  ")).toBe("IMAGERAL")
    })

    it("should drop spaces, dashes and underscores", () => {
      expect(NormalizeAcronym("IMA Geral_2026-Teste")).toBe(
        "IMAGERAL2026TESTE"
      )
    })

    it("should resolve different spellings to the same key", () => {
      expect(NormalizeAcronym("IMA-Geral")).toBe(
        NormalizeAcronym("ima geral")
      )
    })

    it("should return an empty string when the value is blank", () => {
      expect(NormalizeAcronym("   ")).toBe("")
    })
  })
})
