/**
 * @summary
 * Executes the List Checking Accounts use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { ICheckingAccount } from "@domain/checking-account/interfaces/checking-account.interface"
import type { CheckingAccountResponseDTO } from "../dto/checking-account-response.dto"
import { toResponseDTO } from "../mappers/checking-account.mapper"

export interface ListCheckingAccountsInput {
  limit?: number
  offset?: number
}

/**
 * @summary
 * Lists all registered `CheckingAccount` entries.
 *
 * @remarks
 * Supports optional pagination through limit and offset.
 *
 * @example
 * const ENTRIES = await LIST_CHECKING_ACCOUNTS_USE_CASE
 *   .execute({});
 */
export class ListCheckingAccountsUseCase {
  constructor(
    private checkingAccountRepository: ICheckingAccount
  ) {}

  /**
   * @summary
   * Fetches all checking account entries, optionally paginated.
   *
   * @remarks
   * Supports optional pagination through limit and offset.
   *
   * @param input - Pagination options.
   *
   * @returns The matching entries.
   *
   * @example
   * const ENTRIES = await LIST_CHECKING_ACCOUNTS_USE_CASE
   *   .execute({});
   */
  async execute(
    input: ListCheckingAccountsInput
  ): Promise<CheckingAccountResponseDTO[]> {
    const ENTRIES = await this.checkingAccountRepository.findAll(
      {
        limit: input.limit,
        offset: input.offset,
      }
    )
    return ENTRIES.map(toResponseDTO)
  }
}
