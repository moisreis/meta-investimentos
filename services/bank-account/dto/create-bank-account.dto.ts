/**
 * @summary
 * Defines the payload for creating a `BankAccount`.
 *
 * @remarks
 * Agency and account number identify the cash account. Portfolio
 * and bank ids are strings; value objects are built in the
 * service mapper.
 *
 * @example
 * const DTO: CreateBankAccountDTO = {
 *   portfolioId: "portfolio-1",
 *   bankId: "bank-1",
 *   agency: "1234",
 *   accountNumber: "56789-0",
 * };
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface CreateBankAccountDTO {
  portfolioId: string
  bankId: string
  agency: string
  accountNumber: string
}
