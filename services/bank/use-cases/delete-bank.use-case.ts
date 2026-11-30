/**
 * @summary
 * Executes the Delete Bank use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IBank } from "@domain/bank/interfaces/bank.interface"
import { NotFoundError } from "@errors/not-found.error"
import { EntityId } from "@/value-objects"

export interface DeleteBankInput {
  bankId: string
}

/**
 * @summary
 * Deletes an existing `Bank`.
 *
 * @remarks
 * Fetches the bank and removes it when it exists. Throws
 * **NotFoundError** when no bank matches the provided id.
 *
 * @example
 * await DELETE_BANK_USE_CASE.execute({
 *   bankId: "bank-1",
 * });
 */
export class DeleteBankUseCase {
  constructor(private bankRepository: IBank) {}

  /**
   * @summary
   * Deletes the bank with the provided id.
   *
   * @remarks
   * Fetches the bank and removes it when it exists. Throws
   * **NotFoundError** when no bank matches the provided id.
   *
   * @param input - Payload with the target bank id.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await DELETE_BANK_USE_CASE.execute({
   *   bankId: "bank-1",
   * });
   */
  async execute(input: DeleteBankInput): Promise<void> {
    const ID = EntityId.create(input.bankId)
    const BANK = await this.bankRepository.findById(ID)

    if (!BANK) {
      throw new NotFoundError("`Bank` not found.")
    }

    await this.bankRepository.delete(ID)
  }
}
