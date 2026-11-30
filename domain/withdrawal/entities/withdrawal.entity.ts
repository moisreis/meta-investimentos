/**
 * @summary
 * Defines the Withdrawal domain entity.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import {
  EntityId,
  type PositiveMoney,
  type QuotaQuantity,
} from "@/value-objects"
import { ValidationError } from "@/errors"

export interface WithdrawalProps {
  positionId: EntityId
  date: Date
  amount: PositiveMoney
  quotas: QuotaQuantity
  reversedAt?: Date | null
  reversedByUserId?: EntityId | null
  version?: number
  createdAt?: Date
  updatedAt?: Date
}

/**
 * @summary
 * Represents a fund withdrawal made against a position.
 *
 * @remarks
 * Must have positionId, date, amount, quotas. Instances
 * immutable after creation.
 */
export class Withdrawal {
  private readonly _id?: EntityId
  private readonly props: Required<WithdrawalProps>

  // ---------------------------------
  // PROPERTIES
  // ---------------------------------

  /**
   * @summary
   * Returns the unique identifier of the withdrawal.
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
   * Returns the position ID of the withdrawal.
   *
   * @remarks
   * Valid EntityId.
   *
   * @returns EntityId.
   */
  get positionId(): EntityId {
    return this.props.positionId
  }

  /**
   * @summary
   * Returns the date of the withdrawal.
   *
   * @remarks
   * Required Date.
   *
   * @returns Withdrawal Date.
   */
  get date(): Date {
    return new Date(this.props.date)
  }

  /**
   * @summary
   * Returns the amount of the withdrawal.
   *
   * @remarks
   * PositiveMoney value.
   *
   * @returns PositiveMoney.
   */
  get amount(): PositiveMoney {
    return this.props.amount
  }

  /**
   * @summary
   * Returns the quotas of the withdrawal.
   *
   * @remarks
   * QuotaQuantity value.
   *
   * @returns QuotaQuantity.
   */
  get quotas(): QuotaQuantity {
    return this.props.quotas
  }

  /**
   * @summary
   * Returns the reversal date of the withdrawal, if any.
   *
   * @remarks
   * Nullable Date.
   *
   * @returns Reversal Date or null.
   */
  get reversedAt(): Date | null {
    return this.props.reversedAt
      ? new Date(this.props.reversedAt)
      : null
  }

  /**
   * @summary
   * Returns the user ID who reversed the withdrawal, if any.
   *
   * @remarks
   * Nullable EntityId.
   *
   * @returns EntityId or null.
   */
  get reversedByUserId(): EntityId | null {
    return this.props.reversedByUserId
  }

  /**
   * @summary
   * Returns the optimistic-locking version of the withdrawal.
   *
   * @remarks
   * Required number, defaults to zero.
   *
   * @returns Current version number.
   */
  get version(): number {
    return this.props.version
  }

  /**
   * @summary
   * Returns the creation timestamp of the withdrawal.
   *
   * @remarks
   * Defaults to current time.
   *
   * @returns Creation Date.
   */
  get createdAt(): Date {
    return new Date(this.props.createdAt)
  }

  /**
   * @summary
   * Returns the last update timestamp of the withdrawal.
   *
   * @remarks
   * Defaults to current time.
   *
   * @returns Last update Date.
   */
  get updatedAt(): Date {
    return new Date(this.props.updatedAt)
  }

  // ---------------------------------
  // CONSTRUCTION
  // ---------------------------------

  /**
   * @summary
   * Creates a Withdrawal instance.
   *
   * @remarks
   * Private constructor enforces factory method usage.
   *
   * @param props - Required withdrawal properties.
   * @param id - Optional unique identifier string.
   */
  private constructor(
    props: Required<WithdrawalProps>,
    id?: string
  ) {
    this._id = id ? EntityId.create(id) : undefined
    this.props = Object.freeze({
      ...props,
      date: new Date(props.date),
      reversedAt: props.reversedAt
        ? new Date(props.reversedAt)
        : null,
      createdAt: new Date(props.createdAt),
      updatedAt: new Date(props.updatedAt),
    })
  }

  // ---------------------------------
  // FACTORY
  // ---------------------------------

  /**
   * @summary
   * Creates a valid Withdrawal from the provided properties.
   *
   * @remarks
   * Validates positionId, date, amount, quotas. Optional fields
   * default to null; timestamps to now.
   *
   * @param props - Properties required to create the withdrawal.
   * @param id - Optional unique identifier.
   *
   * @returns Valid Withdrawal.
   *
   * @example
   * const WITHDRAWAL = Withdrawal.create({
   *   positionId: EntityId.create(
   *     "ba57ad33-3d94-4a4a-9a6f-b3f916f7b4a2"
   *   ),
   *   date: new Date("2026-01-01T00:00:00.000Z"),
   *   amount: PositiveMoney.create("500.00"),
   *   quotas: QuotaQuantity.create("6.123"),
   * });
   */
  public static create(
    props: WithdrawalProps,
    id?: string
  ): Withdrawal {
    if (!props.positionId || props.positionId.trim() === "") {
      throw new ValidationError(
        "`Withdrawal` must have a position id."
      )
    }
    if (!props.date) {
      throw new ValidationError("`Withdrawal` must have a date.")
    }
    if (!props.amount) {
      throw new ValidationError(
        "`Withdrawal` must have an amount."
      )
    }
    if (!props.quotas) {
      throw new ValidationError("`Withdrawal` must have quotas.")
    }

    const NOW = new Date()

    const NORMALIZED_PROPS: Required<WithdrawalProps> = {
      ...props,
      reversedAt: props.reversedAt ?? null,
      reversedByUserId: props.reversedByUserId ?? null,
      version: props.version ?? 0,
      createdAt: props.createdAt ?? NOW,
      updatedAt: props.updatedAt ?? NOW,
    }

    return new Withdrawal(NORMALIZED_PROPS, id)
  }

  // ---------------------------------
  // MUTATIONS
  // ---------------------------------

  /**
   * @summary
   * Reverses this withdrawal.
   *
   * @remarks
   * Returns new reversed Withdrawal instance. Cannot reverse
   * already reversed withdrawal.
   *
   * @param userId - Reversing user EntityId.
   * @param now - Reversal timestamp (optional, defaults to now).
   *
   * @returns Reversed Withdrawal.
   *
   * @example
   * const REVERSED = withdrawal.reverse(
   *   EntityId.create("user-id")
   * );
   */
  public reverse(userId: EntityId, now?: Date): Withdrawal {
    if (this._id === undefined) {
      throw new ValidationError(
        "Cannot reverse a `Withdrawal` that has not been persisted."
      )
    }
    if (this.props.reversedAt !== null) {
      throw new ValidationError(
        "Cannot reverse a `Withdrawal` that is already reversed."
      )
    }

    const NOW = now ?? new Date()

    return new Withdrawal(
      {
        ...this.props,
        reversedAt: NOW,
        reversedByUserId: userId,
        updatedAt: NOW,
      },
      this._id
    )
  }

  // ---------------------------------
  // COMPARISON
  // ---------------------------------

  /**
   * @summary
   * Compares this Withdrawal with another for equality.
   *
   * @remarks
   * Based on referential equality and unique ID.
   *
   * @param object - The Withdrawal to compare against.
   *
   * @returns True when both IDs match.
   *
   * @example
   * const A = Withdrawal.create(PROPS, ID);
   * const B = Withdrawal.create(PROPS, ID);
   * A.equals(B); // true
   */
  public equals(object?: Withdrawal | null): boolean {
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
