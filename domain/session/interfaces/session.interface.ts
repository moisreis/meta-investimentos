/**
 * @summary
 * Defines the Session contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Session } from "@domain/session/entities/session.entity"
import type { EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `Session` entities.
 *
 * @remarks
 * An `ISession` persists, retrieves, and removes sessions.
 * Supports lookup by id, token, and user id.
 *
 * @example
 * const SESS = await SESSION_REPO.findById(ID);
 */
export interface ISession {
  /**
   * @summary
   * Retrieves the session with the provided id.
   *
   * @remarks
   * Returns null when no session matches.
   *
   * @param id - The unique identifier of the session.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const SESS = await SESSION_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<Session | null>

  /**
   * @summary
   * Retrieves the session with the provided token.
   *
   * @remarks
   * Returns null when no session matches.
   *
   * @param token - The token of the session.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const SESS = await SESSION_REPO.findByToken(TOKEN);
   */
  findByToken(token: string): Promise<Session | null>

  /**
   * @summary
   * Retrieves all sessions belonging to the provided user.
   *
   * @remarks
   * Returns an empty array when no sessions match.
   *
   * @param userId - The id of the user.
   *
   * @returns The matching entries.
   *
   * @example
   * const SESS = await SESSION_REPO.findAllByUserId(USER_ID);
   */
  findAllByUserId(userId: EntityId): Promise<Session[]>

  /**
   * @summary
   * Retrieves all sessions of the provided users.
   *
   * @remarks
   * Returns an empty array when no sessions match.
   *
   * @param userIds - The ids of the users.
   *
   * @returns The matching entries.
   *
   * @example
   * const SESS = await SESSION_REPO
   *   .findAllByUserIds(USER_IDS);
   */
  findAllByUserIds(userIds: EntityId[]): Promise<Session[]>

  /**
   * @summary
   * Persists the provided session.
   *
   * @remarks
   * Inserts a new record when the session has no id; otherwise
   * updates the existing record.
   *
   * @param session - The session to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const SESS = await SESSION_REPO.save(NEW_SESS);
   */
  save(session: Session): Promise<Session>

  /**
   * @summary
   * Removes the session with the provided id.
   *
   * @remarks
   * Resolves when the session is removed.
   *
   * @param id - The unique identifier of the session.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await SESSION_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>
}
