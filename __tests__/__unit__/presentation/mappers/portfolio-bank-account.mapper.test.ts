/**
 * @summary
 * Tests Portfolio Bank Account Mapper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { describe, it, expect } from "vitest"

import { BuildPortfolioBankAccountViews } from "@/presentation/mappers/portfolio-bank-account.mapper"
import type { BankAccountResponseDTO } from "@/services/bank-account/dto/bank-account-response.dto"
import type { BankResponseDTO } from "@/services/bank/dto/bank-response.dto"

const BANK: BankResponseDTO = {
  id: "bank-1",
  code: "001",
  name: "Banco do Brasil",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-02-01T00:00:00.000Z",
}

const ACCOUNT: BankAccountResponseDTO = {
  id: "account-1",
  portfolioId: "portfolio-1",
  bankId: "bank-1",
  agency: "1234",
  accountNumber: "56789-0",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-02-01T00:00:00.000Z",
}

describe("presentation/mappers/portfolio-bank-account.mapper", () => {
  describe("BuildPortfolioBankAccountViews", () => {
    it("should join a portfolio account with its bank registry row", () => {
      expect(
        BuildPortfolioBankAccountViews(
          [ACCOUNT],
          [BANK],
          "portfolio-1"
        )
      ).toEqual([
        {
          id: "account-1",
          bankId: "bank-1",
          bankName: "Banco do Brasil",
          bankCode: "001",
          agency: "1234",
          accountNumber: "56789-0",
        },
      ])
    })

    it("should skip accounts of another portfolio", () => {
      expect(
        BuildPortfolioBankAccountViews(
          [{ ...ACCOUNT, portfolioId: "portfolio-2" }],
          [BANK],
          "portfolio-1"
        )
      ).toEqual([])
    })

    it("should skip accounts whose bank is missing from the registry", () => {
      expect(
        BuildPortfolioBankAccountViews(
          [{ ...ACCOUNT, bankId: "missing-bank" }],
          [BANK],
          "portfolio-1"
        )
      ).toEqual([])
    })

    it("should keep the bank account registry order", () => {
      const secondBank: BankResponseDTO = {
        ...BANK,
        id: "bank-2",
        code: "033",
        name: "Santander",
      }
      const accounts: BankAccountResponseDTO[] = [
        { ...ACCOUNT, id: "account-3", bankId: "bank-2" },
        { ...ACCOUNT, id: "account-2", bankId: "missing-bank" },
        ACCOUNT,
      ]

      const views = BuildPortfolioBankAccountViews(
        accounts,
        [BANK, secondBank],
        "portfolio-1"
      )

      expect(views.map((view) => view.id)).toEqual([
        "account-3",
        "account-1",
      ])
      expect(views[0]?.bankName).toBe("Santander")
      expect(views[0]?.bankCode).toBe("033")
    })

    it("should return an empty list when there are no accounts", () => {
      expect(
        BuildPortfolioBankAccountViews([], [BANK], "portfolio-1")
      ).toEqual([])
    })
  })
})
