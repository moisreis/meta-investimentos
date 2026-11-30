/**
 * @summary
 * Tests Bulk Delete Portfolio Performances.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { describe, it, expect, beforeEach } from "vitest"

import { BulkDeletePortfolioPerformancesUseCase } from "@/services/portfolio-performance/use-cases/bulk-delete-portfolio-performances.use-case"
import { createFakePortfolioPerformanceRepository } from "__tests__/__setup__/_fakes.setup"
import {
  buildEntityId,
  buildPortfolioPerformance,
} from "__tests__/__setup__/_factories.setup"

const FIRST_ID = "00000000-0000-0000-0000-000000000001"
const SECOND_ID = "00000000-0000-0000-0000-000000000002"
const MISSING_ID = "00000000-0000-0000-0000-000000000009"

describe("services/portfolio-performance/use-cases/bulk-delete-portfolio-performances.use-case", () => {
  let portfolioPerformanceRepository: ReturnType<
    typeof createFakePortfolioPerformanceRepository
  >

  beforeEach(() => {
    portfolioPerformanceRepository =
      createFakePortfolioPerformanceRepository()
  })

  describe("BulkDeletePortfolioPerformancesUseCase", () => {
    describe("execute", () => {
      it("should remove every row when all performances exist", async () => {
        await portfolioPerformanceRepository.save(
          buildPortfolioPerformance({
            id: buildEntityId(FIRST_ID),
            date: new Date("2026-01-31T00:00:00.000Z"),
          })
        )
        await portfolioPerformanceRepository.save(
          buildPortfolioPerformance({
            id: buildEntityId(SECOND_ID),
            date: new Date("2026-02-28T00:00:00.000Z"),
          })
        )
        const useCase =
          new BulkDeletePortfolioPerformancesUseCase(
            portfolioPerformanceRepository
          )

        await useCase.execute({
          portfolioPerformanceIds: [FIRST_ID, SECOND_ID],
        })

        expect(
          await portfolioPerformanceRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).toBeNull()
        expect(
          await portfolioPerformanceRepository.findById(
            buildEntityId(SECOND_ID)
          )
        ).toBeNull()
      })

      it("should remove only the existing rows when an id is missing", async () => {
        await portfolioPerformanceRepository.save(
          buildPortfolioPerformance({
            id: buildEntityId(FIRST_ID),
            date: new Date("2026-01-31T00:00:00.000Z"),
          })
        )
        await portfolioPerformanceRepository.save(
          buildPortfolioPerformance({
            id: buildEntityId(SECOND_ID),
            date: new Date("2026-02-28T00:00:00.000Z"),
          })
        )
        const useCase =
          new BulkDeletePortfolioPerformancesUseCase(
            portfolioPerformanceRepository
          )

        await useCase.execute({
          portfolioPerformanceIds: [SECOND_ID, MISSING_ID],
        })

        expect(
          await portfolioPerformanceRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).not.toBeNull()
        expect(
          await portfolioPerformanceRepository.findById(
            buildEntityId(SECOND_ID)
          )
        ).toBeNull()
      })

      it("should keep every row when the id list is empty", async () => {
        await portfolioPerformanceRepository.save(
          buildPortfolioPerformance({
            id: buildEntityId(FIRST_ID),
          })
        )
        const useCase =
          new BulkDeletePortfolioPerformancesUseCase(
            portfolioPerformanceRepository
          )

        await useCase.execute({ portfolioPerformanceIds: [] })

        expect(
          await portfolioPerformanceRepository.findById(
            buildEntityId(FIRST_ID)
          )
        ).not.toBeNull()
      })
    })
  })
})
