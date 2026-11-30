/**
 * @summary
 * Defines the Bank Account contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { BankAccount } from "@domain/bank-account/entities/bank-account.entity"
import type { EntityId } from "@/value-objects"

// Count of bank account rows linked to a portfolio.
export interface PortfolioRowCount {
  // The unique identifier of the portfolio.
  portfolioId: EntityId

  // The number of linked bank account rows.
  count: number
}

// Count of bank account rows linked to a bank.
export interface BankRowCount {
  // The unique identifier of the bank.
  bankId: EntityId

  // The number of linked bank account rows.
  count: number
}

/**
 * @summary
 * Defines the repository contract for `BankAccount` entities.
 *
 * @remarks
 * An `IBankAccount` persists, retrieves, and removes bank
 * accounts. Supports lookup by id, portfolio id, and bank id.
 *
 * @example
 * const BA = await BANK_ACCOUNT_REPO.findById(ID);
 */
export interface IBankAccount {
  /**
   * @summary
   * Retrieves the bank account with the provided id.
   *
   * @remarks
   * Returns null when no bank account matches.
   *
   * @param id - The unique identifier of the bank account.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const BA = await BANK_ACCOUNT_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<BankAccount | null>

  /**
   * @summary
   * Retrieves all bank accounts.
   *
   * @remarks
   * Supports optional pagination through limit and offset.
   *
   * @param options - Optional pagination parameters.
   *
   * @returns The matching entries.
   *
   * @example
   * const BAS = await BANK_ACCOUNT_REPO.findAll();
   */
  findAll(options?: {
    limit?: number
    offset?: number
  }): Promise<BankAccount[]>

  /**
   * @summary
   * Retrieves all bank accounts of the provided portfolio.
   *
   * @remarks
   * Returns an empty array when no bank accounts match.
   *
   * @param portfolioId - The id of the portfolio.
   *
   * @returns The matching entries.
   *
   * @example
   * const BAS = await BANK_ACCOUNT_REPO
   *   .findAllByPortfolioId(PORTFOLIO_ID);
   */
  findAllByPortfolioId(
    portfolioId: EntityId
  ): Promise<BankAccount[]>

  /**
   * @summary
   * Retrieves all bank accounts of the provided portfolios.
   *
   * @remarks
   * Returns an empty array when no bank accounts match.
   *
   * @param portfolioIds - The ids of the portfolios.
   *
   * @returns The matching entries.
   *
   * @example
   * const BAS = await BANK_ACCOUNT_REPO
   *   .findAllByPortfolioIds(PORTFOLIO_IDS);
   */
  findAllByPortfolioIds(
    portfolioIds: EntityId[]
  ): Promise<BankAccount[]>

  /**
   * @summary
   * Counts the bank account rows linked per provided portfolio.
   *
   * @remarks
   * Returns an entry per matched portfolio and an empty array when
   * the input is empty.
   *
   * @param portfolioIds - The ids of the portfolios.
   *
   * @returns The bank account count per portfolio.
   *
   * @example
   * const COUNTS = await BANK_ACCOUNT_REPO
   *   .countByPortfolioIds(PORTFOLIO_IDS);
   */
  countByPortfolioIds(
    portfolioIds: EntityId[]
  ): Promise<PortfolioRowCount[]>

  /**
   * @summary
   * Retrieves all bank accounts of the provided bank.
   *
   * @remarks
   * Returns an empty array when no bank accounts match.
   *
   * @param bankId - The id of the bank.
   *
   * @returns The matching entries.
   *
   * @example
   * const BAS = await BANK_ACCOUNT_REPO
   *   .findAllByBankId(BANK_ID);
   */
  findAllByBankId(bankId: EntityId): Promise<BankAccount[]>

  /**
   * @summary
   * Retrieves all bank accounts of the provided banks.
   *
   * @remarks
   * Returns an empty array when no bank accounts match.
   *
   * @param bankIds - The ids of the banks.
   *
   * @returns The matching entries.
   *
   * @example
   * const BAS = await BANK_ACCOUNT_REPO
   *   .findAllByBankIds(BANK_IDS);
   */
  findAllByBankIds(bankIds: EntityId[]): Promise<BankAccount[]>

  /**
   * @summary
   * Counts the bank account rows linked per provided bank.
   *
   * @remarks
   * Returns an entry per matched bank and an empty array when the
   * input is empty.
   *
   * @param bankIds - The ids of the banks.
   *
   * @returns The bank account count per bank.
   *
   * @example
   * const COUNTS = await BANK_ACCOUNT_REPO
   *   .countByBankIds(BANK_IDS);
   */
  countByBankIds(bankIds: EntityId[]): Promise<BankRowCount[]>

  /**
   * @summary
   * Persists the provided bank account.
   *
   * @remarks
   * Inserts a new record when the bank account has no id;
   * otherwise updates the existing record.
   *
   * @param bankAccount - The bank account to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const BA = await BANK_ACCOUNT_REPO.save(NEW_BA);
   */
  save(bankAccount: BankAccount): Promise<BankAccount>

  /**
   * @summary
   * Removes the bank account with the provided id.
   *
   * @remarks
   * Resolves when the bank account is removed.
   *
   * @param id - The unique identifier of the bank account.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await BANK_ACCOUNT_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>
}
