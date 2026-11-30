/**
 * @summary
 * Defines the Statement domain entity.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { EntityId } from "@/value-objects"
import { ValidationError } from "@/errors"

export interface StatementProps {
  portfolioId?: EntityId | null
  periodStart: Date
  periodEnd: Date
  fileUrl: string
  generatedByUserId?: EntityId | null
  createdAt?: Date
}

/**
 * @summary
 * Represents an investment portfolio statement.
 *
 * @remarks
 * Must have periodStart, periodEnd, fileUrl. Instances are
 * immutable after creation.
 */
export class Statement {
  private readonly _id?: EntityId
  private readonly props: Required<StatementProps>

  // ---------------------------------
  // PROPERTIES
  // ---------------------------------

  /**
   * @summary
   * Returns the unique identifier of the statement.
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
   * Returns the portfolio ID of the statement.
   *
   * @remarks
   * Nullable EntityId.
   *
   * @returns EntityId or null.
   */
  get portfolioId(): EntityId | null {
    return this.props.portfolioId
  }

  /**
   * @summary
   * Returns the start date of the statement period.
   *
   * @remarks
   * Required Date.
   *
   * @returns Period start Date.
   */
  get periodStart(): Date {
    return new Date(this.props.periodStart)
  }

  /**
   * @summary
   * Returns the end date of the statement period.
   *
   * @remarks
   * Required Date.
   *
   * @returns Period end Date.
   */
  get periodEnd(): Date {
    return new Date(this.props.periodEnd)
  }

  /**
   * @summary
   * Returns the file URL of the statement.
   *
   * @remarks
   * Required string URL.
   *
   * @returns File URL string.
   */
  get fileUrl(): string {
    return this.props.fileUrl
  }

  /**
   * @summary
   * Returns the ID of the user who generated the statement.
   *
   * @remarks
   * Nullable EntityId.
   *
   * @returns EntityId or null.
   */
  get generatedByUserId(): EntityId | null {
    return this.props.generatedByUserId
  }

  /**
   * @summary
   * Returns the creation timestamp of the statement.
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
   * Creates a Statement instance.
   *
   * @remarks
   * Private constructor enforces factory method usage.
   *
   * @param props - Required statement properties.
   * @param id - Optional unique identifier string.
   */
  private constructor(
    props: Required<StatementProps>,
    id?: string
  ) {
    this._id = id ? EntityId.create(id) : undefined
    this.props = Object.freeze({
      ...props,
      periodStart: new Date(props.periodStart),
      periodEnd: new Date(props.periodEnd),
      createdAt: new Date(props.createdAt),
    })
  }

  // ---------------------------------
  // FACTORY
  // ---------------------------------

  /**
   * @summary
   * Creates a valid Statement from the provided properties.
   *
   * @remarks
   * Validates periodStart, periodEnd, fileUrl, and period order.
   * Defaults for optional fields.
   *
   * @param props - Properties required to create the statement.
   * @param id - Optional unique identifier.
   *
   * @returns Valid Statement.
   *
   * @example
   * const STATEMENT = Statement.create({
   *   periodStart: new Date("2026-01-01"),
   *   periodEnd: new Date("2026-01-31"),
   *   fileUrl: "https://example.com/statements/january.pdf",
   * });
   */
  public static create(
    props: StatementProps,
    id?: string
  ): Statement {
    if (!props.periodStart) {
      throw new ValidationError(
        "`Statement` must have a period start."
      )
    }
    if (!props.periodEnd) {
      throw new ValidationError(
        "`Statement` must have a period end."
      )
    }
    if (!props.fileUrl || props.fileUrl.trim() === "") {
      throw new ValidationError(
        "`Statement` must have a file url."
      )
    }
    if (
      props.periodStart.getTime() > props.periodEnd.getTime()
    ) {
      throw new ValidationError(
        "`Statement` period start must not be after period end."
      )
    }

    const NOW = new Date()

    const NORMALIZED_PROPS: Required<StatementProps> = {
      ...props,
      portfolioId: props.portfolioId ?? null,
      generatedByUserId: props.generatedByUserId ?? null,
      createdAt: props.createdAt ?? NOW,
    }

    return new Statement(NORMALIZED_PROPS, id)
  }

  // ---------------------------------
  // COMPARISON
  // ---------------------------------

  /**
   * @summary
   * Compares this Statement with another for equality.
   *
   * @remarks
   * Based on referential equality and unique ID.
   *
   * @param object - The Statement to compare against.
   *
   * @returns True when both IDs match.
   *
   * @example
   * const A = Statement.create(PROPS, ID);
   * const B = Statement.create(PROPS, ID);
   * A.equals(B); // true
   */
  public equals(object?: Statement | null): boolean {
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
