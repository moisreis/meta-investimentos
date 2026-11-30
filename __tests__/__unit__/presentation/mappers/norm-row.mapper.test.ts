/**
 * @summary
 * Tests Norm Row Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToNormRow,
  ToNormRows,
} from "@/presentation/mappers/norm-row.mapper"
import type { NormResponseDTO } from "@/services/norm/dto/norm-response.dto"

const NORM: NormResponseDTO = {
  id: "norm-1",
  articleNumber: "Art. 1º",
  name: "Reserva de emergência",
  categoryId: "category-1",
  minAllocation: "10.00",
  maxAllocation: "20.00",
  targetAllocation: "15.00",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-02-01T00:00:00.000Z",
}

const NORM_ROW = {
  id: "norm-1",
  articleNumber: "Art. 1º",
  name: "Reserva de emergência",
  categoryId: "category-1",
  minAllocation: "10.00",
  maxAllocation: "20.00",
  targetAllocation: "15.00",
}

describe("presentation/mappers/norm-row.mapper", () => {
  describe("ToNormRow", () => {
    it("should project every rendered norm field", () => {
      expect(ToNormRow(NORM)).toEqual(NORM_ROW)
    })

    it("should drop the service-only timestamps", () => {
      const row = ToNormRow(NORM)

      expect(row).not.toHaveProperty("createdAt")
      expect(row).not.toHaveProperty("updatedAt")
    })
  })

  describe("ToNormRows", () => {
    it("should project the norm read models in order", () => {
      const OTHER_NORM: NormResponseDTO = {
        ...NORM,
        id: "norm-2",
        name: "Renda fixa",
      }

      expect(ToNormRows([NORM, OTHER_NORM])).toEqual([
        NORM_ROW,
        { ...NORM_ROW, id: "norm-2", name: "Renda fixa" },
      ])
    })

    it("should return an empty list when there are no norms", () => {
      expect(ToNormRows([])).toEqual([])
    })
  })
})
