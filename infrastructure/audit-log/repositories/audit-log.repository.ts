/**
 * @summary
 * Implements the Audit Log repository.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { and, desc, eq, inArray } from "drizzle-orm"
import type {
  PgAsyncDatabase,
  PgQueryResultHKT,
} from "drizzle-orm/pg-core"

import { AuditLog } from "@domain/audit-log/entities/audit-log.entity"
import type { IAuditLog } from "@domain/audit-log/interfaces/audit-log.interface"
import { EntityId } from "@/value-objects"
import { ToDomain, ToInsert } from "../mappers/audit-log.mapper"
import { auditLog } from "@db-schemas/audit-log.schema"

export type DbClient = PgAsyncDatabase<PgQueryResultHKT>

/**
 * @summary
 * Implements the audit log persistence contract.
 *
 * @remarks
 * Maps `audit_log` rows to `AuditLog` entities and back. Lookups
 * rely on the primary key, the `(entity, entity_id)` index, and
 * the user id index.
 *
 * @example
 * const REPO = new AuditLogRepository(DB_CLIENT);
 */
export class AuditLogRepository implements IAuditLog {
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
   * const REPO = new AuditLogRepository(DB_CLIENT);
   */
  constructor(db: DbClient) {
    this.db = db
  }

  /**
   * @summary
   * Retrieves the audit log with the provided id.
   *
   * @remarks
   * Returns null when no row matches the id.
   *
   * @param id - The unique identifier of the audit log.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const LOG = await AUDIT_LOG_REPO.findById(ID);
   */
  async findById(id: EntityId): Promise<AuditLog | null> {
    const [ROW] = await this.db
      .select()
      .from(auditLog)
      .where(eq(auditLog.id, id))
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Retrieves all audit logs ordered by most recent first.
   *
   * @remarks
   * Orders by creation timestamp descending so the newest entry
   * appears first. Returns an empty array when the table has no
   * rows.
   *
   * @returns All audit log entries.
   *
   * @example
   * const LOGS = await AUDIT_LOG_REPO.findAll();
   */
  async findAll(): Promise<AuditLog[]> {
    const ROWS = await this.db
      .select()
      .from(auditLog)
      .orderBy(desc(auditLog.createdAt))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves all logs for the provided entity.
   *
   * @remarks
   * Returns an empty array when no rows match.
   *
   * @param entity - The name of the audited entity.
   *
   * @returns The matching entities.
   *
   * @example
   * const LOGS = await AUDIT_LOG_REPO
   *   .findAllByEntity("Bank");
   */
  async findAllByEntity(entity: string): Promise<AuditLog[]> {
    const ROWS = await this.db
      .select()
      .from(auditLog)
      .where(eq(auditLog.entity, entity))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves all logs for an entity and entity id pair.
   *
   * @remarks
   * Returns an empty array when no rows match.
   *
   * @param entity - The name of the audited entity.
   * @param entityId - The id of the audited instance.
   *
   * @returns The matching entities.
   *
   * @example
   * const LOGS = await AUDIT_LOG_REPO
   *   .findAllByEntityAndEntityId("Bank", "1");
   */
  async findAllByEntityAndEntityId(
    entity: string,
    entityId: EntityId
  ): Promise<AuditLog[]> {
    const ROWS = await this.db
      .select()
      .from(auditLog)
      .where(
        and(
          eq(auditLog.entity, entity),
          eq(auditLog.entityId, entityId)
        )
      )

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves all logs for the provided entity ids.
   *
   * @remarks
   * Batched lookup avoids an N+1 query pattern. Returns an empty
   * array when no rows match.
   *
   * @param entity - The name of the audited entity.
   * @param entityIds - The ids of the audited entities.
   *
   * @returns The matching entities.
   *
   * @example
   * const LOGS = await AUDIT_LOG_REPO
   *   .findAllByEntityAndEntityIds("Bank", IDS);
   */
  async findAllByEntityAndEntityIds(
    entity: string,
    entityIds: EntityId[]
  ): Promise<AuditLog[]> {
    if (entityIds.length === 0) {
      return []
    }

    const ROWS = await this.db
      .select()
      .from(auditLog)
      .where(
        and(
          eq(auditLog.entity, entity),
          inArray(auditLog.entityId, entityIds)
        )
      )

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves all logs performed by the provided user id.
   *
   * @remarks
   * Returns an empty array when no rows match.
   *
   * @param userId - The id of the acting user.
   *
   * @returns The matching entities.
   *
   * @example
   * const LOGS = await AUDIT_LOG_REPO
   *   .findAllByUserId("user-1");
   */
  async findAllByUserId(userId: EntityId): Promise<AuditLog[]> {
    const ROWS = await this.db
      .select()
      .from(auditLog)
      .where(eq(auditLog.userId, userId))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves all logs performed by the provided user ids.
   *
   * @remarks
   * Batched lookup avoids an N+1 query pattern. Returns an empty
   * array when no rows match.
   *
   * @param userIds - The ids of the acting users.
   *
   * @returns The matching entities.
   *
   * @example
   * const LOGS = await AUDIT_LOG_REPO
   *   .findAllByUserIds(USER_IDS);
   */
  async findAllByUserIds(
    userIds: EntityId[]
  ): Promise<AuditLog[]> {
    if (userIds.length === 0) {
      return []
    }

    const ROWS = await this.db
      .select()
      .from(auditLog)
      .where(inArray(auditLog.userId, userIds))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Persists the provided audit log.
   *
   * @remarks
   * Audit logs are append-only: the record is always inserted,
   * regardless of whether the entity carries an id.
   *
   * @param persisted - The audit log to persist.
   *
   * @returns The persisted entity.
   *
   * @example
   * const SAVED = await AUDIT_LOG_REPO.save(LOG);
   */
  async save(persisted: AuditLog): Promise<AuditLog> {
    const [ROW] = await this.db
      .insert(auditLog)
      .values(ToInsert(persisted))
      .returning()

    return ToDomain(ROW)
  }
}
