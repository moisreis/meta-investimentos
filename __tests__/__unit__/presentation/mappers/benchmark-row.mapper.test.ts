/**
 * @summary
 * Tests Benchmark Row Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToBenchmarkRow,
  ToBenchmarkRows,
} from "@/presentation/mappers/benchmark-row.mapper"

const DTO = {
  id: "benchmark-1",
  acronym: "CDI",
  name: "Certificados de Depósitos Interbancários",
  createdAt: "2026-01-01T00:00:00.000Z",
}

const SECOND_DTO = {
  ...DTO,
  id: "benchmark-2",
  acronym: "IPCA",
  name: "Índice Nacional de Preços ao Consumidor Amplo",
}

describe("presentation/mappers/benchmark-row.mapper", () => {
  describe("ToBenchmarkRow", () => {
    it("should project the rendered fields onto the benchmark row", () => {
      const row = ToBenchmarkRow(DTO)

      expect(row).toEqual({
        id: "benchmark-1",
        acronym: "CDI",
        name: "Certificados de Depósitos Interbancários",
      })
    })

    it("should drop the timestamp when projecting a benchmark", () => {
      const row = ToBenchmarkRow(DTO)

      expect(row).not.toHaveProperty("createdAt")
    })
  })

  describe("ToBenchmarkRows", () => {
    it("should map every benchmark read model preserving the input order", () => {
      const rows = ToBenchmarkRows([DTO, SECOND_DTO])

      expect(rows).toEqual([
        {
          id: "benchmark-1",
          acronym: "CDI",
          name: "Certificados de Depósitos Interbancários",
        },
        {
          id: "benchmark-2",
          acronym: "IPCA",
          name: "Índice Nacional de Preços ao Consumidor Amplo",
        },
      ])
    })

    it("should return an empty list when there are no benchmarks", () => {
      expect(ToBenchmarkRows([])).toEqual([])
    })
  })
})
