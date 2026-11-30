/**
 * @summary
 * Executes the Delete Application use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IApplication } from "@domain/application/interfaces/application.interface"
import { NotFoundError } from "@errors/not-found.error"
import { EntityId } from "@/value-objects"

export interface DeleteApplicationInput {
  applicationId: string
}

/**
 * @summary
 * Deletes an existing `Application`.
 *
 * @remarks
 * Fetches the application and removes it when it exists. Throws
 * **NotFoundError** when no application matches the provided id.
 *
 * @example
 * await DELETE_APPLICATION_USE_CASE.execute({
 *   applicationId: "application-1",
 * });
 */
export class DeleteApplicationUseCase {
  constructor(private applicationRepository: IApplication) {}

  /**
   * @summary
   * Deletes the application with the provided id.
   *
   * @remarks
   * Fetches the application and removes it when it exists. Throws
   * **NotFoundError** when no application matches the provided id.
   *
   * @param input - Payload with the target application id.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await DELETE_APPLICATION_USE_CASE.execute({
   *   applicationId: "application-1",
   * });
   */
  async execute(input: DeleteApplicationInput): Promise<void> {
    const ID = EntityId.create(input.applicationId)
    const APPLICATION =
      await this.applicationRepository.findById(ID)
    if (!APPLICATION) {
      throw new NotFoundError("`Application` not found.")
    }
    await this.applicationRepository.delete(ID)
  }
}
