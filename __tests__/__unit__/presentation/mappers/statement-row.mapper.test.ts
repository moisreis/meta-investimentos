/**
 * @summary
 * Tests the statement presentation row mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import {
  ToStatementRow,
  ToStatementRows,
} from "@/presentation/mappers/statement-row.mapper"
import type { StatementResponseDTO } from "@/services/statement/dto/statement-response.dto"

const DTO: StatementResponseDTO = {
  id: "statement-1",
  portfolioId: "portfolio-1",
  periodStart: "2026-01-01T00:00:00.000Z",
  periodEnd: "2026-01-31T23:59:59.000Z",
  fileUrl: "https://cdn.test/january.pdf",
  generatedByUserId: "user-7",
  createdAt: "2026-02-01T08:15:00.000Z",
}

describe("presentation/mappers/statement-row.mapper", () => {
  describe("ToStatementRow", () => {
    it("should copy every statement field onto the row", () => {
      expect(ToStatementRow(DTO)).toEqual({
        id: "statement-1",
        portfolioId: "portfolio-1",
        periodStart: "2026-01-01T00:00:00.000Z",
        fileUrl: "https://cdn.test/january.pdf",
        generatedByUserId: "user-7",
        periodEnd: "2026-01-31T23:59:59.000Z",
        createdAt: "2026-02-01T08:15:00.000Z",
      })
    })

    it("should preserve null portfolio and generating user ids", () => {
      const row = ToStatementRow({
        ...DTO,
        portfolioId: null,
        generatedByUserId: null,
      })

      expect(row.portfolioId).toBeNull()
      expect(row.generatedByUserId).toBeNull()
    })
  })

  describe("ToStatementRows", () => {
    it("should project every read model in order", () => {
      const second: StatementResponseDTO = {
        ...DTO,
        id: "statement-2",
        portfolioId: null,
        periodStart: "2026-02-01T00:00:00.000Z",
        periodEnd: "2026-02-28T23:59:59.000Z",
        fileUrl: "https://cdn.test/february.pdf",
        generatedByUserId: null,
      }

      expect(ToStatementRows([DTO, second])).toEqual([
        {
          id: "statement-1",
          portfolioId: "portfolio-1",
          periodStart: "2026-01-01T00:00:00.000Z",
          fileUrl: "https://cdn.test/january.pdf",
          generatedByUserId: "user-7",
          periodEnd: "2026-01-31T23:59:59.000Z",
          createdAt: "2026-02-01T08:15:00.000Z",
        },
        {
          id: "statement-2",
          portfolioId: null,
          periodStart: "2026-02-01T00:00:00.000Z",
          fileUrl: "https://cdn.test/february.pdf",
          generatedByUserId: null,
          periodEnd: "2026-02-28T23:59:59.000Z",
          createdAt: "2026-02-01T08:15:00.000Z",
        },
      ])
    })

    it("should return an empty array when there are no read models", () => {
      expect(ToStatementRows([])).toEqual([])
    })
  })
})
