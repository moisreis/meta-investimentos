/**
 * @summary
 * Tests Application Row Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToApplicationRow,
  ToApplicationRows,
} from "@/presentation/mappers/application-row.mapper"

const DTO = {
  id: "application-1",
  positionId: "position-1",
  date: "2026-01-15T00:00:00.000Z",
  amount: "2500.75",
  quotas: "100.00",
  quotaValue: "25.0075",
  reversedAt: null,
  reversedByUserId: null,
  createdAt: "2026-01-15T01:00:00.000Z",
  updatedAt: "2026-01-16T01:00:00.000Z",
}

const REVERSED_DTO = {
  ...DTO,
  id: "application-2",
  reversedAt: "2026-02-20T18:00:00.000Z",
  reversedByUserId: "user-3",
}

describe("presentation/mappers/application-row.mapper", () => {
  describe("ToApplicationRow", () => {
    it("should project the rendered movement fields onto the application row", () => {
      const row = ToApplicationRow(DTO)

      expect(row).toEqual({
        id: "application-1",
        positionId: "position-1",
        date: "2026-01-15T00:00:00.000Z",
        amount: "2500.75",
        quotas: "100.00",
        quotaValue: "25.0075",
        reversedAt: null,
      })
    })

    it("should drop the service-only fields when projecting an application", () => {
      const row = ToApplicationRow(DTO)

      expect(row).not.toHaveProperty("reversedByUserId")
      expect(row).not.toHaveProperty("createdAt")
      expect(row).not.toHaveProperty("updatedAt")
    })

    it("should carry the reversal date when the application was reversed", () => {
      const row = ToApplicationRow(REVERSED_DTO)

      expect(row.reversedAt).toBe("2026-02-20T18:00:00.000Z")
    })
  })

  describe("ToApplicationRows", () => {
    it("should map every application read model preserving the input order", () => {
      const rows = ToApplicationRows([DTO, REVERSED_DTO])

      expect(rows).toEqual([
        {
          id: "application-1",
          positionId: "position-1",
          date: "2026-01-15T00:00:00.000Z",
          amount: "2500.75",
          quotas: "100.00",
          quotaValue: "25.0075",
          reversedAt: null,
        },
        {
          id: "application-2",
          positionId: "position-1",
          date: "2026-01-15T00:00:00.000Z",
          amount: "2500.75",
          quotas: "100.00",
          quotaValue: "25.0075",
          reversedAt: "2026-02-20T18:00:00.000Z",
        },
      ])
    })

    it("should return an empty list when there are no applications", () => {
      expect(ToApplicationRows([])).toEqual([])
    })
  })
})
