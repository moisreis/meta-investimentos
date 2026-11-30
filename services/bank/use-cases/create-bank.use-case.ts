/**
 * @summary
 * Executes the Create Bank use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Bank } from "@domain/bank/entities/bank.entity"
import { IBank } from "@domain/bank/interfaces/bank.interface"
import type { BankResponseDTO } from "../dto/bank-response.dto"
import {
  toCreateBankProps,
  toResponseDTO,
} from "../mappers/bank.mapper"

export interface CreateBankInput {
  code: string
  name: string
}

/**
 * @summary
 * Creates a new `Bank` and persists it.
 *
 * @remarks
 * Builds entity props through the create mapper and saves the
 * bank with the bank repository.
 *
 * @example
 * const BANK = await CREATE_BANK_USE_CASE.execute({
 *   code: "237",
 *   name: "Banco Bradesco",
 * });
 */
export class CreateBankUseCase {
  constructor(private bankRepository: IBank) {}

  /**
   * @summary
   * Creates and persists a new bank.
   *
   * @remarks
   * Builds entity props through the create mapper and saves the
   * bank with the bank repository.
   *
   * @param input - The bank creation payload.
   *
   * @returns The persisted bank.
   *
   * @example
   * const BANK = await CREATE_BANK_USE_CASE.execute({
   *   code: "237",
   *   name: "Banco Bradesco",
   * });
   */
  async execute(
    input: CreateBankInput
  ): Promise<BankResponseDTO> {
    const PROPS = toCreateBankProps(input)
    const BANK = Bank.create(PROPS)
    const SAVED = await this.bankRepository.save(BANK)
    return toResponseDTO(SAVED)
  }
}
