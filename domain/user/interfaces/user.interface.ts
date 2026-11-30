/**
 * @summary
 * Defines the User contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { User } from "@domain/user/entities/user.entity"
import type { CPF, EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `User` entities.
 *
 * @remarks
 * An `IUser` persists, retrieves, and removes users. Supports
 * lookup by id, email, and **CPF**.
 *
 * @example
 * const USER = await USER_REPO.findById(ID);
 */
export interface IUser {
  /**
   * @summary
   * Retrieves the user with the provided id.
   *
   * @remarks
   * Returns null when no user matches.
   *
   * @param id - The unique identifier of the user.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const USER = await USER_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<User | null>

  /**
   * @summary
   * Retrieves all users with the provided ids.
   *
   * @remarks
   * Returns an empty array when no users match.
   *
   * @param ids - The unique identifiers of the users.
   *
   * @returns The matching entries.
   *
   * @example
   * const USERS = await USER_REPO.findAllByIds(IDS);
   */
  findAllByIds(ids: EntityId[]): Promise<User[]>

  /**
   * @summary
   * Retrieves the user with the provided email.
   *
   * @remarks
   * Returns null when no user matches.
   *
   * @param email - The email of the user.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const USER = await USER_REPO.findByEmail(EMAIL);
   */
  findByEmail(email: string): Promise<User | null>

  /**
   * @summary
   * Retrieves the user with the provided **CPF**.
   *
   * @remarks
   * Returns null when no user matches.
   *
   * @param cpf - The **CPF** value object of the user.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const USER = await USER_REPO.findByCpf(CPF);
   */
  findByCpf(cpf: CPF): Promise<User | null>

  /**
   * @summary
   * Retrieves all users, optionally paginated.
   *
   * @remarks
   * Use limit and offset to paginate results.
   *
   * @param options - The pagination options.
   *
   * @returns The matching entries.
   *
   * @example
   * const USERS = await USER_REPO.findAll();
   */
  findAll(options?: {
    limit?: number
    offset?: number
  }): Promise<User[]>

  /**
   * @summary
   * Persists the provided user.
   *
   * @remarks
   * Inserts a new record when the user has no id; otherwise
   * updates the existing record.
   *
   * @param user - The user to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const USER = await USER_REPO.save(NEW_USER);
   */
  save(user: User): Promise<User>

  /**
   * @summary
   * Removes the user with the provided id.
   *
   * @remarks
   * Resolves when the user is removed.
   *
   * @param id - The unique identifier of the user.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await USER_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>
}
