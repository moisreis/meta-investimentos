/**
 * @summary
 * Tests Bank Row Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToBankRow,
  ToBankRows,
} from "@/presentation/mappers/bank-row.mapper"

const DTO = {
  id: "bank-1",
  code: "237",
  name: "Banco Bradesco",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-02-15T12:00:00.000Z",
}

const SECOND_DTO = {
  ...DTO,
  id: "bank-2",
  code: "341",
  name: "Banco Itaú",
}

describe("presentation/mappers/bank-row.mapper", () => {
  describe("ToBankRow", () => {
    it("should project the rendered fields onto the bank row", () => {
      const row = ToBankRow(DTO)

      expect(row).toEqual({
        id: "bank-1",
        code: "237",
        name: "Banco Bradesco",
      })
    })

    it("should drop the timestamps when projecting a bank", () => {
      const row = ToBankRow(DTO)

      expect(row).not.toHaveProperty("createdAt")
      expect(row).not.toHaveProperty("updatedAt")
    })
  })

  describe("ToBankRows", () => {
    it("should map every bank read model preserving the input order", () => {
      const rows = ToBankRows([DTO, SECOND_DTO])

      expect(rows).toEqual([
        { id: "bank-1", code: "237", name: "Banco Bradesco" },
        { id: "bank-2", code: "341", name: "Banco Itaú" },
      ])
    })

    it("should return an empty list when there are no banks", () => {
      expect(ToBankRows([])).toEqual([])
    })
  })
})
