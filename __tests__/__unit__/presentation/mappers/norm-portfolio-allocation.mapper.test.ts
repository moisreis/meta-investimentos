/**
 * @summary
 * Tests Norm Portfolio Allocation Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToNormAllocationInput,
  ToNormPortfolioAllocationRows,
} from "@/presentation/mappers/norm-portfolio-allocation.mapper"
import type { NormOption } from "@/presentation/types/norms-portfolio.types"
import type { NormPortfolioResponseDTO } from "@/services/norms-portfolio/dto/norm-portfolio-response.dto"

const NORM: NormOption = {
  id: "norm-1",
  name: "Reserva de emergência",
  articleNumber: "Art. 1º",
  minAllocation: "10.5",
  targetAllocation: "15.00",
  maxAllocation: "20.999",
}

const RELATION: NormPortfolioResponseDTO = {
  id: "relation-1",
  normId: "norm-1",
  portfolioId: "portfolio-1",
  minAllocation: "5.00",
  targetAllocation: "10.5",
  maxAllocation: "15.00",
  createdAt: "2026-01-01T00:00:00.000Z",
}

describe("presentation/mappers/norm-portfolio-allocation.mapper", () => {
  describe("ToNormPortfolioAllocationRows", () => {
    it("should join the relation with the norm and mask both corridors", () => {
      expect(
        ToNormPortfolioAllocationRows([RELATION], [NORM])
      ).toEqual([
        {
          normId: "norm-1",
          normName: "Reserva de emergência",
          articleNumber: "Art. 1º",
          minAllocation: "5,00",
          targetAllocation: "10,5",
          maxAllocation: "15,00",
          normMinAllocation: "10,5",
          normTargetAllocation: "15,00",
          normMaxAllocation: "20,99",
        },
      ])
    })

    it("should drop relations whose norm is missing from the registry", () => {
      const relation: NormPortfolioResponseDTO = {
        ...RELATION,
        id: "relation-2",
        normId: "missing-norm",
      }

      expect(
        ToNormPortfolioAllocationRows([relation], [NORM])
      ).toEqual([])
    })

    it("should keep the relation order regardless of the registry order", () => {
      const secondNorm: NormOption = {
        ...NORM,
        id: "norm-2",
        name: "Renda fixa",
        articleNumber: "Art. 2º",
      }
      const relations: NormPortfolioResponseDTO[] = [
        RELATION,
        {
          ...RELATION,
          id: "relation-2",
          normId: "norm-2",
        },
      ]

      const rows = ToNormPortfolioAllocationRows(relations, [
        secondNorm,
        NORM,
      ])

      expect(rows.map((row) => row.normId)).toEqual([
        "norm-1",
        "norm-2",
      ])
      expect(rows[1]?.normName).toBe("Renda fixa")
      expect(rows[1]?.articleNumber).toBe("Art. 2º")
    })

    it("should return an empty list when there are no relations", () => {
      expect(ToNormPortfolioAllocationRows([], [NORM])).toEqual(
        []
      )
    })
  })

  describe("ToNormAllocationInput", () => {
    it("should unmask the three bounds for the service input", () => {
      expect(
        ToNormAllocationInput({
          normId: "norm-1",
          minAllocation: "5,00",
          targetAllocation: "10,5",
          maxAllocation: "15,00",
        })
      ).toEqual({
        normId: "norm-1",
        minAllocation: "5",
        targetAllocation: "10.5",
        maxAllocation: "15",
      })
    })

    it("should return an empty string for an unparsable bound", () => {
      expect(
        ToNormAllocationInput({
          normId: "norm-1",
          minAllocation: "5,00",
          targetAllocation: "sem valor",
          maxAllocation: "15,00",
        }).targetAllocation
      ).toBe("")
    })
  })
})
