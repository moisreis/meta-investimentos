/**
 * @summary
 * Implements the Statement repository.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { eq, inArray } from "drizzle-orm"
import type {
  PgAsyncDatabase,
  PgQueryResultHKT,
} from "drizzle-orm/pg-core"

import { Statement } from "@domain/statement/entities/statement.entity"
import type { IStatement } from "@domain/statement/interfaces/statement.interface"
import { EntityId } from "@/value-objects"
import {
  ToDomain,
  ToInsert,
  ToUpdate,
} from "../mappers/statement.mapper"
import { statement } from "@db-schemas/statement.schema"
import { NotFoundError } from "@errors/not-found.error"

export type DbClient = PgAsyncDatabase<PgQueryResultHKT>

/**
 * @summary
 * Implements the statement persistence contract.
 *
 * @remarks
 * Maps `statement` rows to entities and back. The date typed
 * `periodStart` and `periodEnd` columns return as strings and
 * hydrate through `new Date`. Lookups rely on the primary key
 * and the indexes on portfolio and generating user ids.
 *
 * @example
 * const REPO = new StatementRepository(DB_CLIENT);
 */
export class StatementRepository implements IStatement {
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
   * const REPO = new StatementRepository(DB_CLIENT);
   */
  constructor(db: DbClient) {
    this.db = db
  }

  /**
   * @summary
   * Retrieves the statement with the provided id.
   *
   * @remarks
   * Returns null when no row matches the id.
   *
   * @param id - The unique identifier of the statement.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const STATEMENT = await STMT_REPO.findById(ID);
   */
  async findById(id: EntityId): Promise<Statement | null> {
    const [ROW] = await this.db
      .select()
      .from(statement)
      .where(eq(statement.id, id))
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Retrieves every statement of the provided portfolio id.
   *
   * @remarks
   * Returns an empty array when no rows match.
   *
   * @param portfolioId - The id of the portfolio.
   *
   * @returns The matching statements.
   *
   * @example
   * const STATEMENTS = await STMT_REPO
   *   .findAllByPortfolioId(PORTFOLIO_ID);
   */
  async findAllByPortfolioId(
    portfolioId: EntityId
  ): Promise<Statement[]> {
    const ROWS = await this.db
      .select()
      .from(statement)
      .where(eq(statement.portfolioId, portfolioId))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves statements of any provided portfolio id.
   *
   * @remarks
   * Batched lookup avoids an N+1 query pattern. Returns an empty
   * array when no ids match.
   *
   * @param portfolioIds - The ids of the portfolios.
   *
   * @returns The matching statements.
   *
   * @example
   * const STATEMENTS = await STMT_REPO
   *   .findAllByPortfolioIds(PORTFOLIO_IDS);
   */
  async findAllByPortfolioIds(
    portfolioIds: EntityId[]
  ): Promise<Statement[]> {
    if (portfolioIds.length === 0) {
      return []
    }

    const ROWS = await this.db
      .select()
      .from(statement)
      .where(inArray(statement.portfolioId, portfolioIds))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves every statement a user generated.
   *
   * @remarks
   * Returns an empty array when no rows match.
   *
   * @param userId - The id of the generating user.
   *
   * @returns The matching statements.
   *
   * @example
   * const STATEMENTS = await STMT_REPO
   *   .findAllByGeneratedByUserId(USER_ID);
   */
  async findAllByGeneratedByUserId(
    userId: EntityId
  ): Promise<Statement[]> {
    const ROWS = await this.db
      .select()
      .from(statement)
      .where(eq(statement.generatedByUserId, userId))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves every statement any provided user generated.
   *
   * @remarks
   * Batched lookup avoids an N+1 query pattern. Returns an empty
   * array when no ids match.
   *
   * @param userIds - The ids of the generating users.
   *
   * @returns The matching statements.
   *
   * @example
   * const STATEMENTS = await STMT_REPO
   *   .findAllByGeneratedByUserIds(USER_IDS);
   */
  async findAllByGeneratedByUserIds(
    userIds: EntityId[]
  ): Promise<Statement[]> {
    if (userIds.length === 0) {
      return []
    }

    const ROWS = await this.db
      .select()
      .from(statement)
      .where(inArray(statement.generatedByUserId, userIds))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Persists the provided statement.
   *
   * @remarks
   * Inserts a new row when the entity has no id. Updates the
   * existing row or throws `NotFoundError` when missing.
   *
   * @param persisted - The statement to persist.
   *
   * @returns The persisted entity.
   *
   * @example
   * const SAVED = await STMT_REPO.save(STATEMENT);
   */
  async save(persisted: Statement): Promise<Statement> {
    if (persisted.id) {
      const [ROW] = await this.db
        .update(statement)
        .set(ToUpdate(persisted))
        .where(eq(statement.id, persisted.id))
        .returning()

      if (!ROW) {
        throw new NotFoundError(
          `Statement with id ${persisted.id} was not found.`
        )
      }

      return ToDomain(ROW)
    }

    const [ROW] = await this.db
      .insert(statement)
      .values(ToInsert(persisted))
      .returning()

    return ToDomain(ROW)
  }

  /**
   * @summary
   * Removes the statement with the provided id.
   *
   * @remarks
   * Resolves when the row is removed.
   *
   * @param id - The unique identifier of the statement.
   *
   * @example
   * await STMT_REPO.delete(ID);
   */
  async delete(id: EntityId): Promise<void> {
    await this.db.delete(statement).where(eq(statement.id, id))
  }
}
