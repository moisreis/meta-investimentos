/**
 * @summary
 * Tests Get Portfolio.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
} from "vitest"

import { GetPortfolioUseCase } from "@/services/portfolio/use-cases/get-portfolio.use-case"
import { NotFoundError } from "@errors/not-found.error"
import { ValidationError } from "@errors/validation.error"
import { createFakePortfolioRepository } from "__tests__/__setup__/_fakes.setup"
import {
  buildEntityId,
  buildPortfolio,
  buildSignedPercentage,
} from "__tests__/__setup__/_factories.setup"
import {
  useFixedClock,
  useRealClock,
} from "__tests__/__setup__/_clock.setup"

const ID = "00000000-0000-0000-0000-000000000002"

describe("services/portfolio/use-cases/get-portfolio.use-case", () => {
  let portfolioRepository: ReturnType<
    typeof createFakePortfolioRepository
  >

  beforeEach(() => {
    useFixedClock()
    portfolioRepository = createFakePortfolioRepository()
  })

  afterEach(() => {
    useRealClock()
  })

  describe("execute", () => {
    it("should map the stored portfolio when the portfolio exists", async () => {
      const saved = await portfolioRepository.save(
        buildPortfolio({
          id: buildEntityId(ID),
          acronym: "ME",
          name: "Meu Portfolio",
          userId: buildEntityId("user-7"),
        })
      )
      const useCase = new GetPortfolioUseCase(
        portfolioRepository
      )

      const response = await useCase.execute({
        portfolioId: saved.id!,
      })

      expect(response.id).toBe(ID)
      expect(response.acronym).toBe("ME")
      expect(response.name).toBe("Meu Portfolio")
      expect(response.userId).toBe("user-7")
    })

    it("should expose the annual interest rate as a decimal string when the portfolio exists", async () => {
      const saved = await portfolioRepository.save(
        buildPortfolio({
          id: buildEntityId(ID),
          annualInterestRate: buildSignedPercentage("11.25"),
        })
      )
      const useCase = new GetPortfolioUseCase(
        portfolioRepository
      )

      const response = await useCase.execute({
        portfolioId: saved.id!,
      })

      expect(response.annualInterestRate).toBe("11.25")
    })

    it("should throw NotFoundError when the portfolio does not exist", async () => {
      const useCase = new GetPortfolioUseCase(
        portfolioRepository
      )

      await expect(
        useCase.execute({ portfolioId: ID })
      ).rejects.toThrow(NotFoundError)
    })

    it("should throw ValidationError when the portfolio id is blank", async () => {
      const useCase = new GetPortfolioUseCase(
        portfolioRepository
      )

      await expect(
        useCase.execute({ portfolioId: "  " })
      ).rejects.toThrow(ValidationError)
    })
  })
})
