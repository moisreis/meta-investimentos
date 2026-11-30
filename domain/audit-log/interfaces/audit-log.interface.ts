/**
 * @summary
 * Defines the Audit Log contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { AuditLog } from "@domain/audit-log/entities/audit-log.entity"
import type { EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `AuditLog` entities.
 *
 * @remarks
 * An `IAuditLog` persists and retrieves audit logs. Supports
 * lookup by id, entity, entity id, and user id. Audit logs are
 * immutable and are never removed.
 *
 * @example
 * const LOG = await AUDIT_LOG_REPO.findById(ID);
 */
export interface IAuditLog {
  /**
   * @summary
   * Retrieves the log with the provided id.
   *
   * @remarks
   * Returns null when no log matches.
   *
   * @param id - The unique identifier of the log.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const LOG = await AUDIT_LOG_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<AuditLog | null>

  /**
   * @summary
   * Retrieves all audit logs ordered by most recent first.
   *
   * @remarks
   * Returns an empty array when no logs exist. Orders by creation
   * timestamp descending so the newest activity appears first.
   *
   * @returns All audit log entries.
   *
   * @example
   * const LOGS = await AUDIT_LOG_REPO.findAll();
   */
  findAll(): Promise<AuditLog[]>

  /**
   * @summary
   * Retrieves all logs that refer to the provided entity.
   *
   * @remarks
   * Returns an empty array when no logs match.
   *
   * @param entity - The name of the audited entity.
   *
   * @returns The matching entries.
   *
   * @example
   * const LOGS = await AUDIT_LOG_REPO.findAllByEntity(ENTITY);
   */
  findAllByEntity(entity: string): Promise<AuditLog[]>

  /**
   * @summary
   * Retrieves all logs that refer to the entity and id.
   *
   * @remarks
   * Returns an empty array when no logs match.
   *
   * @param entity - The name of the audited entity.
   *
   * @returns The matching entries.
   *
   * @example
   * const LOGS = await AUDIT_LOG_REPO
   *   .findAllByEntityAndEntityId(ENTITY, ENTITY_ID);
   */
  findAllByEntityAndEntityId(
    entity: string,
    entityId: EntityId
  ): Promise<AuditLog[]>

  /**
   * @summary
   * Retrieves all logs for the entity and provided ids.
   *
   * @remarks
   * Returns an empty array when no logs match.
   *
   * @param entity - The name of the audited entity.
   *
   * @returns The matching entries.
   *
   * @example
   * const LOGS = await AUDIT_LOG_REPO
   *   .findAllByEntityAndEntityIds(ENTITY, ENTITY_IDS);
   */
  findAllByEntityAndEntityIds(
    entity: string,
    entityIds: EntityId[]
  ): Promise<AuditLog[]>

  /**
   * @summary
   * Retrieves all logs performed by the provided user.
   *
   * @remarks
   * Returns an empty array when no logs match.
   *
   * @param userId - The unique identifier of the user.
   *
   * @returns The matching entries.
   *
   * @example
   * const LOGS = await AUDIT_LOG_REPO.findAllByUserId(USER_ID);
   */
  findAllByUserId(userId: EntityId): Promise<AuditLog[]>

  /**
   * @summary
   * Retrieves all logs performed by the provided user ids.
   *
   * @remarks
   * Returns an empty array when no logs match.
   *
   * @param userIds - The unique identifiers of the users.
   *
   * @returns The matching entries.
   *
   * @example
   * const LOGS = await AUDIT_LOG_REPO
   *   .findAllByUserIds(USER_IDS);
   */
  findAllByUserIds(userIds: EntityId[]): Promise<AuditLog[]>

  /**
   * @summary
   * Persists the provided log.
   *
   * @remarks
   * Logs are append-only records and are never updated. A new
   * record is inserted with its generated id.
   *
   * @param auditLog - The log to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const LOG = await AUDIT_LOG_REPO.save(NEW_LOG);
   */
  save(auditLog: AuditLog): Promise<AuditLog>
}
