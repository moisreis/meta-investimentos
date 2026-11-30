/**
 * @summary
 * Defines the Bank domain entity.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { EntityId } from "@/value-objects"
import { ValidationError } from "@/errors"

export interface BankProps {
  code: string
  name: string
  createdAt?: Date
  updatedAt?: Date
}

/**
 * @summary
 * Represents a financial institution.
 *
 * @remarks
 * Must have code and name. Instances immutable after creation.
 */
export class Bank {
  private readonly _id?: EntityId
  private readonly props: Required<BankProps>

  // ---------------------------------
  // PROPERTIES
  // ---------------------------------

  /**
   * @summary
   * Returns the unique identifier of the bank.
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
   * Returns the code of the bank.
   *
   * @remarks
   * Required string (e.g., "001").
   *
   * @returns Code string.
   */
  get code(): string {
    return this.props.code
  }

  /**
   * @summary
   * Returns the name of the bank.
   *
   * @remarks
   * Required string.
   *
   * @returns Name string.
   */
  get name(): string {
    return this.props.name
  }

  /**
   * @summary
   * Returns the creation timestamp of the bank.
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
   * Returns the last update timestamp of the bank.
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
   * Creates a Bank instance.
   *
   * @remarks
   * Private constructor enforces factory method usage.
   *
   * @param props - Required bank properties.
   * @param id - Optional unique identifier string.
   */
  private constructor(props: Required<BankProps>, id?: string) {
    this._id = id ? EntityId.create(id) : undefined
    this.props = Object.freeze({
      ...props,
      createdAt: new Date(props.createdAt),
      updatedAt: new Date(props.updatedAt),
    })
  }

  // ---------------------------------
  // FACTORY
  // ---------------------------------

  /**
   * @summary
   * Creates a valid Bank from the provided properties.
   *
   * @remarks
   * Validates code and name. Timestamps default to current time.
   *
   * @param props - Properties required to create the bank.
   * @param id - Optional unique identifier.
   *
   * @returns Valid Bank instance.
   *
   * @example
   * const BANK = Bank.create({
   *   code: "001",
   *   name: "Banco do Brasil",
   * });
   */
  public static create(props: BankProps, id?: string): Bank {
    if (!props.code || props.code.trim() === "") {
      throw new ValidationError("`Bank` must have a code.")
    }
    if (!props.name || props.name.trim() === "") {
      throw new ValidationError("`Bank` must have a name.")
    }

    const NOW = new Date()

    const NORMALIZED_PROPS: Required<BankProps> = {
      ...props,
      createdAt: props.createdAt ?? NOW,
      updatedAt: props.updatedAt ?? NOW,
    }

    return new Bank(NORMALIZED_PROPS, id)
  }

  // ---------------------------------
  // MUTATIONS
  // ---------------------------------

  /**
   * @summary
   * Renames this bank.
   *
   * @remarks
   * Returns new Bank instance with updated name.
   *
   * @param name - New bank name.
   * @param now - Update timestamp (optional, defaults to now).
   *
   * @returns Bank with updated name.
   *
   * @example
   * const RENAMED = bank.rename("Banco do Brasil S.A.");
   */
  public rename(name: string, now?: Date): Bank {
    if (!name || name.trim() === "") {
      throw new ValidationError("`Bank` must have a name.")
    }

    const NOW = now ?? new Date()

    return new Bank(
      {
        ...this.props,
        name,
        updatedAt: NOW,
      },
      this._id
    )
  }

  /**
   * @summary
   * Changes the code of this bank.
   *
   * @remarks
   * Returns new Bank instance with updated code.
   *
   * @param code - New bank code.
   * @param now - Update timestamp (optional, defaults to now).
   *
   * @returns Bank with updated code.
   *
   * @example
   * const RECODED = bank.changeCode("002");
   */
  public changeCode(code: string, now?: Date): Bank {
    if (!code || code.trim() === "") {
      throw new ValidationError("`Bank` must have a code.")
    }

    const NOW = now ?? new Date()

    return new Bank(
      {
        ...this.props,
        code,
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
   * Compares this Bank with another for equality.
   *
   * @remarks
   * Based on referential equality and unique ID.
   *
   * @param object - The Bank to compare against.
   *
   * @returns True when both IDs match.
   *
   * @example
   * const A = Bank.create(PROPS, ID);
   * const B = Bank.create(PROPS, ID);
   * A.equals(B); // true
   */
  public equals(object?: Bank | null): boolean {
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
