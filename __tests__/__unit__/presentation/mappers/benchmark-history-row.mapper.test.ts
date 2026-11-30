/**
 * @summary
 * Tests Benchmark History Row Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToBenchmarkHistoryRow,
  ToBenchmarkHistoryRows,
} from "@/presentation/mappers/benchmark-history-row.mapper"

const DTO = {
  id: "history-1",
  benchmarkId: "benchmark-1",
  date: "2026-01-31T00:00:00.000Z",
  rate: "0.0091",
  createdAt: "2026-02-01T00:00:00.000Z",
}

const MISSING_BENCHMARK_DTO = {
  ...DTO,
  id: "history-2",
  benchmarkId: "benchmark-missing",
}

const BENCHMARK = {
  id: "benchmark-1",
  acronym: "CDI",
  name: "Certificados de Depósitos Interbancários",
}

const BENCHMARKS_BY_ID = { "benchmark-1": BENCHMARK }

describe("presentation/mappers/benchmark-history-row.mapper", () => {
  describe("ToBenchmarkHistoryRow", () => {
    it("should attach the benchmark name and acronym to the history row", () => {
      const row = ToBenchmarkHistoryRow(DTO, BENCHMARK)

      expect(row).toEqual({
        id: "history-1",
        benchmarkId: "benchmark-1",
        benchmarkName:
          "Certificados de Depósitos Interbancários",
        benchmarkAcronym: "CDI",
        date: "2026-01-31T00:00:00.000Z",
        rate: "0.0091",
      })
    })

    it("should fall back to empty benchmark labels when no benchmark is attached", () => {
      const row = ToBenchmarkHistoryRow(DTO, null)

      expect(row.benchmarkName).toBe("")
      expect(row.benchmarkAcronym).toBe("")
    })

    it("should drop the timestamp when projecting a benchmark history", () => {
      const row = ToBenchmarkHistoryRow(DTO, BENCHMARK)

      expect(row).not.toHaveProperty("createdAt")
    })
  })

  describe("ToBenchmarkHistoryRows", () => {
    it("should attach each benchmark by id while preserving the input order", () => {
      const rows = ToBenchmarkHistoryRows(
        [DTO, MISSING_BENCHMARK_DTO],
        BENCHMARKS_BY_ID
      )

      expect(rows).toEqual([
        {
          id: "history-1",
          benchmarkId: "benchmark-1",
          benchmarkName:
            "Certificados de Depósitos Interbancários",
          benchmarkAcronym: "CDI",
          date: "2026-01-31T00:00:00.000Z",
          rate: "0.0091",
        },
        {
          id: "history-2",
          benchmarkId: "benchmark-missing",
          benchmarkName: "",
          benchmarkAcronym: "",
          date: "2026-01-31T00:00:00.000Z",
          rate: "0.0091",
        },
      ])
    })

    it("should return an empty list when there is no benchmark history", () => {
      expect(
        ToBenchmarkHistoryRows([], BENCHMARKS_BY_ID)
      ).toEqual([])
    })
  })
})
