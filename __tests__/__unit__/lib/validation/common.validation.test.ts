/**
 * @summary
 * Tests Common.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { describe, it, expect } from "vitest"
import { ID_SCHEMA } from "@/lib/validation/common.validation"

describe("lib/validation/common.validation", () => {
  describe("ID_SCHEMA", () => {
    it("should accept valid id string", () => {
      const result = ID_SCHEMA.safeParse("abc123")

      expect(result.success).toBe(true)
      expect(result.data).toBe("abc123")
    })

    it("should trim whitespace", () => {
      const result = ID_SCHEMA.safeParse("  abc123  ")

      expect(result.success).toBe(true)
      expect(result.data).toBe("abc123")
    })

    it("should reject empty string", () => {
      const result = ID_SCHEMA.safeParse("")
      expect(result.success).toBe(false)
    })

    it("should reject whitespace only", () => {
      const result = ID_SCHEMA.safeParse("   ")
      expect(result.success).toBe(false)
    })

    it("should reject null", () => {
      const result = ID_SCHEMA.safeParse(null)
      expect(result.success).toBe(false)
    })

    it("should reject undefined", () => {
      const result = ID_SCHEMA.safeParse(undefined)
      expect(result.success).toBe(false)
    })

    it("should reject non-string", () => {
      const result = ID_SCHEMA.safeParse(123)
      expect(result.success).toBe(false)
    })
  })
})
