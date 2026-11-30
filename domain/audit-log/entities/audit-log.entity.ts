/**
 * @summary
 * Defines the Audit Log domain entity.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { EntityId } from "@/value-objects"
import { ValidationError } from "@/errors"

interface AuditLogProps {
  entity: string
  entityId: EntityId
  action: string
  changes?: Record<string, unknown> | null
  userId?: EntityId | null
  createdAt?: Date
}

/**
 * @summary
 * Represents an audit log entry.
 *
 * @remarks
 * Must have entity, entityId, action. Instances immutable after
 * creation.
 */
export class AuditLog {
  private readonly _id?: EntityId
  private readonly props: Required<AuditLogProps>

  // ---------------------------------
  // PROPERTIES
  // ---------------------------------

  /**
   * @summary
   * Returns the unique identifier of the audit log.
   *
   * @remarks
   * Undefined if not yet persisted.
   *
   * @returns EntityId or undefined.
   */
  get id(): EntityId | undefined {
    return this._id
  }

  /**
   * @summary
   * Returns the entity the audit log refers to.
   *
   * @remarks
   * Required string.
   *
   * @returns Entity name string.
   */
  get entity(): string {
    return this.props.entity
  }

  /**
   * @summary
   * Returns the entity ID the audit log refers to.
   *
   * @remarks
   * Valid EntityId.
   *
   * @returns EntityId.
   */
  get entityId(): EntityId {
    return this.props.entityId
  }

  /**
   * @summary
   * Returns the action performed on the entity.
   *
   * @remarks
   * Required string (e.g., "CREATED", "UPDATED", "DELETED").
   *
   * @returns Action string.
   */
  get action(): string {
    return this.props.action
  }

  /**
   * @summary
   * Returns the changes recorded for the entity.
   *
   * @remarks
   * Nullable record of field changes.
   *
   * @returns Changes record or null.
   */
  get changes(): Record<string, unknown> | null {
    return this.props.changes
  }

  /**
   * @summary
   * Returns the user ID who performed the action.
   *
   * @remarks
   * Nullable EntityId.
   *
   * @returns EntityId or null.
   */
  get userId(): EntityId | null {
    return this.props.userId
  }

  /**
   * @summary
   * Returns the creation timestamp of the audit log.
   *
   * @remarks
   * Defaults to current time.
   *
   * @returns Creation Date.
   */
  get createdAt(): Date {
    return new Date(this.props.createdAt)
  }

  // ---------------------------------
  // CONSTRUCTION
  // ---------------------------------

  /**
   * @summary
   * Creates an AuditLog instance.
   *
   * @remarks
   * Private constructor enforces factory method usage.
   *
   * @param props - Required audit log properties.
   * @param id - Optional unique identifier string.
   */
  private constructor(
    props: Required<AuditLogProps>,
    id?: string
  ) {
    this._id = id ? EntityId.create(id) : undefined
    this.props = Object.freeze({
      ...props,
      createdAt: new Date(props.createdAt),
    })
  }

  // ---------------------------------
  // FACTORY
  // ---------------------------------

  /**
   * @summary
   * Creates a valid AuditLog from the provided properties.
   *
   * @remarks
   * Validates entity, entityId, action. Optional fields default.
   * createdAt defaults to current time.
   *
   * @param props - Properties required to create the audit log.
   * @param id - Optional unique identifier.
   *
   * @returns Valid AuditLog instance.
   *
   * @example
   * const AUDIT_LOG = AuditLog.create({
   *   entity: "User",
   *   entityId: EntityId.create(
   *     "ba57ad33-3d94-4a4a-9a6f-b3f916f7b4a2"
   *   ),
   *   action: "CREATED",
   * });
   */
  public static create(
    props: AuditLogProps,
    id?: string
  ): AuditLog {
    if (!props.entity || props.entity.trim() === "") {
      throw new ValidationError(
        "`AuditLog` must have an entity."
      )
    }
    if (!props.entityId || props.entityId.trim() === "") {
      throw new ValidationError(
        "`AuditLog` must have an entity id."
      )
    }
    if (!props.action || props.action.trim() === "") {
      throw new ValidationError(
        "`AuditLog` must have an action."
      )
    }

    const NOW = new Date()

    const NORMALIZED_PROPS: Required<AuditLogProps> = {
      ...props,
      changes: props.changes ?? null,
      userId: props.userId ?? null,
      createdAt: props.createdAt ?? NOW,
    }

    return new AuditLog(NORMALIZED_PROPS, id)
  }

  // ---------------------------------
  // COMPARISON
  // ---------------------------------

  /**
   * @summary
   * Compares this AuditLog with another for equality.
   *
   * @remarks
   * Based on referential equality and unique ID.
   *
   * @param object - The AuditLog to compare against.
   *
   * @returns True when both IDs match.
   *
   * @example
   * const A = AuditLog.create(PROPS, ID);
   * const B = AuditLog.create(PROPS, ID);
   * A.equals(B); // true
   */
  public equals(object?: AuditLog | null): boolean {
    if (object == null || object === undefined) {
      return false
    }
    if (this === object) {
      return true
    }
    if (!this._id || !object._id) {
      return false
    }

    return this._id === object._id
  }
}
