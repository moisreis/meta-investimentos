/**
 * @summary
 * Tests Checking Account Row Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToCheckingAccountRow,
  ToCheckingAccountRows,
} from "@/presentation/mappers/checking-account-row.mapper"

const DTO = {
  id: "checking-1",
  bankAccountId: "bank-account-1",
  date: "2026-01-31T00:00:00.000Z",
  value: "1250.75",
}

const SECOND_DTO = {
  ...DTO,
  id: "checking-2",
  date: "2026-02-28T00:00:00.000Z",
  value: "-320.40",
}

describe("presentation/mappers/checking-account-row.mapper", () => {
  describe("ToCheckingAccountRow", () => {
    it("should copy the rendered fields onto the checking account row", () => {
      const row = ToCheckingAccountRow(DTO)

      expect(row).toEqual({
        id: "checking-1",
        bankAccountId: "bank-account-1",
        date: "2026-01-31T00:00:00.000Z",
        value: "1250.75",
      })
    })

    it("should preserve a negative value without formatting it", () => {
      const row = ToCheckingAccountRow(SECOND_DTO)

      expect(row.value).toBe("-320.40")
    })
  })

  describe("ToCheckingAccountRows", () => {
    it("should map every checking account read model preserving the input order", () => {
      const rows = ToCheckingAccountRows([DTO, SECOND_DTO])

      expect(rows).toEqual([
        {
          id: "checking-1",
          bankAccountId: "bank-account-1",
          date: "2026-01-31T00:00:00.000Z",
          value: "1250.75",
        },
        {
          id: "checking-2",
          bankAccountId: "bank-account-1",
          date: "2026-02-28T00:00:00.000Z",
          value: "-320.40",
        },
      ])
    })

    it("should return an empty list when there are no checking accounts", () => {
      expect(ToCheckingAccountRows([])).toEqual([])
    })
  })
})
