/**
 * @summary
 * Tests Has Role.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { describe, it, expect } from "vitest"
import { HasRole } from "@/lib/authz/has-role"

describe("lib/authz/has-role", () => {
  describe("HasRole", () => {
    it("should return true when user role is in allowed list", () => {
      expect(HasRole("USER", ["USER", "MANAGER"])).toBe(true)
    })

    it("should return true when user role is MANAGER and MANAGER allowed", () => {
      expect(HasRole("MANAGER", ["MANAGER"])).toBe(true)
    })

    it("should return false when user role not in allowed list", () => {
      expect(HasRole("USER", ["MANAGER"])).toBe(false)
    })

    it("should return false when user role is USER and only MANAGER allowed", () => {
      expect(HasRole("MANAGER", ["USER"])).toBe(false)
    })
  })
})
