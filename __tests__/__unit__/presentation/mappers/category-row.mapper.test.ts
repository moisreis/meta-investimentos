/**
 * @summary
 * Tests Category Row Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToCategoryRow,
  ToCategoryRows,
} from "@/presentation/mappers/category-row.mapper"

const DTO = {
  id: "category-1",
  name: "Ações",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-02-15T12:00:00.000Z",
}

const SECOND_DTO = {
  ...DTO,
  id: "category-2",
  name: "Fundos imobiliários",
}

describe("presentation/mappers/category-row.mapper", () => {
  describe("ToCategoryRow", () => {
    it("should project the rendered fields onto the category row", () => {
      const row = ToCategoryRow(DTO)

      expect(row).toEqual({ id: "category-1", name: "Ações" })
    })

    it("should drop the timestamps when projecting a category", () => {
      const row = ToCategoryRow(DTO)

      expect(row).not.toHaveProperty("createdAt")
      expect(row).not.toHaveProperty("updatedAt")
    })
  })

  describe("ToCategoryRows", () => {
    it("should map every category read model preserving the input order", () => {
      const rows = ToCategoryRows([DTO, SECOND_DTO])

      expect(rows).toEqual([
        { id: "category-1", name: "Ações" },
        { id: "category-2", name: "Fundos imobiliários" },
      ])
    })

    it("should return an empty list when there are no categories", () => {
      expect(ToCategoryRows([])).toEqual([])
    })
  })
})
