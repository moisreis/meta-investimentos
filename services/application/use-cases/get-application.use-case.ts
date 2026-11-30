/**
 * @summary
 * Executes the Get Application use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IApplication } from "@domain/application/interfaces/application.interface"
import { NotFoundError } from "@errors/not-found.error"
import { EntityId } from "@/value-objects"
import type { ApplicationResponseDTO } from "../dto/application-response.dto"
import { toResponseDTO } from "../mappers/application.mapper"

export interface GetApplicationInput {
  applicationId: string
}

/**
 * @summary
 * Retrieves an existing `Application` by its id.
 *
 * @remarks
 * Throws **NotFoundError** when no application matches the
 * provided id.
 *
 * @example
 * const APPLICATION = await GET_APPLICATION_USE_CASE.execute({
 *   applicationId: "application-1",
 * });
 */
export class GetApplicationUseCase {
  constructor(private applicationRepository: IApplication) {}

  /**
   * @summary
   * Fetches the application with the provided id.
   *
   * @remarks
   * Throws **NotFoundError** when no application matches the
   * provided id.
   *
   * @param input - Payload with the target application
   *                id.
   *
   * @returns The matching application.
   *
   * @example
   * const APPLICATION = await GET_APPLICATION_USE_CASE.execute({
   *   applicationId: "application-1",
   * });
   */
  async execute(
    input: GetApplicationInput
  ): Promise<ApplicationResponseDTO> {
    const ID = EntityId.create(input.applicationId)
    const APPLICATION =
      await this.applicationRepository.findById(ID)
    if (!APPLICATION) {
      throw new NotFoundError("`Application` not found.")
    }
    return toResponseDTO(APPLICATION)
  }
}
