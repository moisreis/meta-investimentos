/**
 * @summary
 * Implements the User repository.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { asc, eq, inArray } from "drizzle-orm"
import type {
  PgAsyncDatabase,
  PgQueryResultHKT,
} from "drizzle-orm/pg-core"

import { User } from "@domain/user/entities/user.entity"
import type { IUser } from "@domain/user/interfaces/user.interface"
import { CPF, EntityId } from "@/value-objects"
import {
  ToDomain,
  ToInsert,
  ToUpdate,
} from "../mappers/user.mapper"
import { user } from "@db-schemas/user.schema"
import { NotFoundError } from "@errors/not-found.error"

export type DbClient = PgAsyncDatabase<PgQueryResultHKT>

/**
 * @summary
 * Implements the user persistence contract.
 *
 * @remarks
 * Maps `user` rows to `User` entities and back. Lookups rely on
 * the primary key, the email unique constraint, and the cpf
 * unique constraint.
 *
 * @example
 * const REPO = new UserRepository(DB_CLIENT);
 */
export class UserRepository implements IUser {
  private readonly db: DbClient

  /**
   * @summary
   * Binds the repository to a database client.
   *
   * @remarks
   * The client runs every query issued by the repository.
   *
   * @param db - The **Drizzle** database client.
   *
   * @example
   * const REPO = new UserRepository(DB_CLIENT);
   */
  constructor(db: DbClient) {
    this.db = db
  }

  /**
   * @summary
   * Retrieves the user with the provided id.
   *
   * @remarks
   * Returns null when no row matches the id.
   *
   * @param id - The unique identifier of the user.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const USER = await USER_REPO.findById(ID);
   */
  async findById(id: EntityId): Promise<User | null> {
    const [ROW] = await this.db
      .select()
      .from(user)
      .where(eq(user.id, id))
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Retrieves the user with the provided email.
   *
   * @remarks
   * Returns null when no row matches the email.
   *
   * @param email - The email address to search for.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const USER = await USER_REPO.findByEmail(EMAIL);
   */
  async findByEmail(email: string): Promise<User | null> {
    const [ROW] = await this.db
      .select()
      .from(user)
      .where(eq(user.email, email))
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Retrieves the user with the provided cpf.
   *
   * @remarks
   * Returns null when no row matches the cpf.
   *
   * @param cpf - The cpf to search for.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const USER = await USER_REPO.findByCpf(CPF);
   */
  async findByCpf(cpf: CPF): Promise<User | null> {
    const [ROW] = await this.db
      .select()
      .from(user)
      .where(eq(user.cpf, cpf.value))
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Retrieves all users with any of the provided ids.
   *
   * @remarks
   * Batched lookup avoids an N+1 query pattern. Returns an empty
   * array when no ids match.
   *
   * @param ids - The ids of the users to retrieve.
   *
   * @returns The matching users.
   *
   * @example
   * const USERS = await USER_REPO.findAllByIds(IDS);
   */
  async findAllByIds(ids: EntityId[]): Promise<User[]> {
    if (ids.length === 0) {
      return []
    }

    const ROWS = await this.db
      .select()
      .from(user)
      .where(inArray(user.id, ids))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves a paginated collection of users.
   *
   * @remarks
   * Orders by `createdAt` ascending. Every row is returned unless
   * `limit` is provided.
   *
   * @param options - Optional pagination parameters.
   *
   * @returns The matching users.
   *
   * @example
   * const USERS = await USER_REPO.findAll({
   *   limit: 20, offset: 0
   * });
   */
  async findAll(options?: {
    limit?: number
    offset?: number
  }): Promise<User[]> {
    const QUERY = this.db
      .select()
      .from(user)
      .orderBy(asc(user.createdAt))

    // Returns every row unless the caller asks for a
    // window. A paginated caller must always set limit,
    // because offset is only valid alongside it.
    const ROWS =
      options?.limit === undefined
        ? await QUERY
        : await QUERY.limit(options.limit).offset(
            options.offset ?? 0
          )

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Persists the provided user.
   *
   * @remarks
   * Inserts a new row when the entity has no id. Updates the
   * existing row otherwise.
   *
   * @param persisted - The user to persist.
   *
   * @returns The persisted entity.
   *
   * @example
   * const SAVED = await USER_REPO.save(USER);
   */
  async save(persisted: User): Promise<User> {
    if (persisted.id) {
      const [ROW] = await this.db
        .update(user)
        .set(ToUpdate(persisted))
        .where(eq(user.id, persisted.id))
        .returning()

      if (!ROW) {
        throw new NotFoundError(
          `User with id ${persisted.id} was not found.`
        )
      }

      return ToDomain(ROW)
    }

    const [ROW] = await this.db
      .insert(user)
      .values(ToInsert(persisted))
      .returning()

    return ToDomain(ROW)
  }

  /**
   * @summary
   * Removes the user with the provided id.
   *
   * @remarks
   * Resolves when the row is removed.
   *
   * @param id - The unique identifier of the user.
   *
   * @example
   * await USER_REPO.delete(ID);
   */
  async delete(id: EntityId): Promise<void> {
    await this.db.delete(user).where(eq(user.id, id))
  }
}
