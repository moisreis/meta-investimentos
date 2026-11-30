/**
 * @summary
 * Tests Performance Calculation validation.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { describe, expect, it } from "vitest"

import { ID_SCHEMA } from "@/lib/validation/common.validation"
import { BuildStartPerformanceCalculationSchema } from "@/lib/validation/performance-calculation.validation"

const SCHEMA = BuildStartPerformanceCalculationSchema({
  targetId: ID_SCHEMA.nullable(),
})

describe("lib/validation/performance-calculation.validation", () => {
  describe("BuildStartPerformanceCalculationSchema", () => {
    it("should accept a 366 day window", () => {
      const result = SCHEMA.safeParse({
        targetId: null,
        from: "2026-01-01",
        to: "2027-01-01",
      })

      expect(result.success).toBe(true)
    })

    it("should reject a window longer than 366 days", () => {
      const result = SCHEMA.safeParse({
        targetId: null,
        from: "2026-01-01",
        to: "2027-01-02",
      })

      expect(result.success).toBe(false)
    })

    it("should reject a start after the end", () => {
      const result = SCHEMA.safeParse({
        targetId: "target-1",
        from: "2026-02-01",
        to: "2026-01-31",
      })

      expect(result.success).toBe(false)
    })

    it("should keep the route specific target field", () => {
      const result = SCHEMA.safeParse({
        targetId: "target-1",
        from: "2026-01-01",
        to: "2026-01-31",
      })

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data.targetId).toBe("target-1")
      }
    })

    it("should reject a missing target field", () => {
      const result = SCHEMA.safeParse({
        from: "2026-01-01",
        to: "2026-01-31",
      })

      expect(result.success).toBe(false)
    })
  })
})
