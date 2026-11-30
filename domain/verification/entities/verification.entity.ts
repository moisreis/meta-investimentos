/**
 * @summary
 * Defines the Verification domain entity.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { EntityId } from "@/value-objects"
import { ValidationError } from "@/errors"

interface VerificationProps {
  identifier: string
  value: string
  expiresAt: Date
  createdAt?: Date
  updatedAt?: Date
}

/**
 * @summary
 * Represents a one-time verification value for an identifier.
 *
 * @remarks
 * Must have identifier, value, and expiration date. Instances
 * are immutable after creation.
 */
export class Verification {
  private readonly _id?: EntityId
  private readonly props: Required<VerificationProps>

  // ---------------------------------
  // PROPERTIES
  // ---------------------------------

  /**
   * @summary
   * Returns the unique identifier of the verification.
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
   * Returns the identifier the verification is tied to.
   *
   * @remarks
   * The identifier string (e.g., "reset-password:email").
   *
   * @returns Identifier string.
   */
  get identifier(): string {
    return this.props.identifier
  }

  /**
   * @summary
   * Returns the verification value.
   *
   * @remarks
   * The raw token or code value.
   *
   * @returns Verification value.
   */
  get value(): string {
    return this.props.value
  }

  /**
   * @summary
   * Returns the expiration date of the verification.
   *
   * @remarks
   * The Date after which the verification is invalid.
   *
   * @returns Expiration Date.
   */
  get expiresAt(): Date {
    return new Date(this.props.expiresAt)
  }

  /**
   * @summary
   * Returns the creation timestamp of the verification.
   *
   * @remarks
   * Defaults to current time if not provided.
   *
   * @returns Creation Date.
   */
  get createdAt(): Date {
    return new Date(this.props.createdAt)
  }

  /**
   * @summary
   * Returns the last update timestamp of the verification.
   *
   * @remarks
   * Defaults to current time if not provided.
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
   * Creates a Verification instance.
   *
   * @remarks
   * Private constructor enforces factory method usage.
   *
   * @param props - Required verification properties.
   * @param id - Optional unique identifier string.
   */
  private constructor(
    props: Required<VerificationProps>,
    id?: string
  ) {
    this._id = id ? EntityId.create(id) : undefined
    this.props = Object.freeze({
      ...props,
      expiresAt: new Date(props.expiresAt),
      createdAt: new Date(props.createdAt),
      updatedAt: new Date(props.updatedAt),
    })
  }

  // ---------------------------------
  // FACTORY
  // ---------------------------------

  /**
   * @summary
   * Creates a valid Verification from the provided properties.
   *
   * @remarks
   * Validates identifier, value, and expiresAt. Timestamps
   * default
   * to current time.
   *
   * @param props - Properties to create the verification.
   * @param id - Optional unique identifier.
   *
   * @returns Valid Verification.
   *
   * @example
   * const VERIFICATION = Verification.create({
   *   identifier: "reset-password:jose@example.com",
   *   value: "reset-token",
   *   expiresAt: new Date("2026-02-01T00:00:00.000Z"),
   * });
   */
  public static create(
    props: VerificationProps,
    id?: string
  ): Verification {
    if (!props.identifier || props.identifier.trim() === "") {
      throw new ValidationError(
        "`Verification` must have an identifier."
      )
    }
    if (!props.value || props.value.trim() === "") {
      throw new ValidationError(
        "`Verification` must have a value."
      )
    }
    if (!props.expiresAt) {
      throw new ValidationError(
        "`Verification` must have an expiration date."
      )
    }

    const NOW = new Date()

    const NORMALIZED_PROPS: Required<VerificationProps> = {
      ...props,
      createdAt: props.createdAt ?? NOW,
      updatedAt: props.updatedAt ?? NOW,
    }

    return new Verification(NORMALIZED_PROPS, id)
  }

  // ---------------------------------
  // COMPARISON
  // ---------------------------------

  /**
   * @summary
   * Compares this Verification with another for equality.
   *
   * @remarks
   * Based on referential equality and unique ID.
   *
   * @param object - The Verification to compare against.
   *
   * @returns True when both IDs match.
   *
   * @example
   * const A = Verification.create(PROPS, ID);
   * const B = Verification.create(PROPS, ID);
   * A.equals(B); // true
   */
  public equals(object?: Verification | null): boolean {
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
