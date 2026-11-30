/**
 * @summary
 * Executes the List Users use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IUser } from "@domain/user/interfaces/user.interface"
import type { UserResponseDTO } from "../dto/user-response.dto"
import { toResponseDTO } from "../mappers/user.mapper"

export interface ListUsersInput {
  limit?: number
  offset?: number
}

/**
 * @summary
 * Lists all registered `User` entries.
 *
 * @remarks
 * Supports optional pagination through limit and offset.
 *
 * @example
 * const USERS = await LIST_USERS_USE_CASE.execute({});
 */
export class ListUsersUseCase {
  constructor(private userRepository: IUser) {}

  /**
   * @summary
   * Fetches all users, optionally paginated.
   *
   * @remarks
   * Supports optional pagination through limit and offset.
   *
   * @param input - Pagination options.
   *
   * @returns The matching users.
   *
   * @example
   * const USERS = await LIST_USERS_USE_CASE.execute({});
   */
  async execute(
    input: ListUsersInput
  ): Promise<UserResponseDTO[]> {
    const USERS = await this.userRepository.findAll({
      limit: input.limit,
      offset: input.offset,
    })
    return USERS.map(toResponseDTO)
  }
}
