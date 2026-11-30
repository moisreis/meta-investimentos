/**
 * @summary
 * Tests Bank Account Row Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToBankAccountRow,
  ToBankAccountRows,
} from "@/presentation/mappers/bank-account-row.mapper"

const DTO = {
  id: "bank-account-1",
  portfolioId: "portfolio-1",
  bankId: "bank-1",
  agency: "1234",
  accountNumber: "56789-0",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-02-15T12:00:00.000Z",
}

const SECOND_DTO = {
  ...DTO,
  id: "bank-account-2",
  agency: "0001",
  accountNumber: "98765-4",
}

describe("presentation/mappers/bank-account-row.mapper", () => {
  describe("ToBankAccountRow", () => {
    it("should project the rendered fields onto the bank account row", () => {
      const row = ToBankAccountRow(DTO)

      expect(row).toEqual({
        id: "bank-account-1",
        portfolioId: "portfolio-1",
        bankId: "bank-1",
        agency: "1234",
        accountNumber: "56789-0",
      })
    })

    it("should drop the timestamps when projecting a bank account", () => {
      const row = ToBankAccountRow(DTO)

      expect(row).not.toHaveProperty("createdAt")
      expect(row).not.toHaveProperty("updatedAt")
    })
  })

  describe("ToBankAccountRows", () => {
    it("should map every bank account read model preserving the input order", () => {
      const rows = ToBankAccountRows([DTO, SECOND_DTO])

      expect(rows).toEqual([
        {
          id: "bank-account-1",
          portfolioId: "portfolio-1",
          bankId: "bank-1",
          agency: "1234",
          accountNumber: "56789-0",
        },
        {
          id: "bank-account-2",
          portfolioId: "portfolio-1",
          bankId: "bank-1",
          agency: "0001",
          accountNumber: "98765-4",
        },
      ])
    })

    it("should return an empty list when there are no bank accounts", () => {
      expect(ToBankAccountRows([])).toEqual([])
    })
  })
})
