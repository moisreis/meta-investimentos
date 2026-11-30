/**
 * @summary
 * Defines the Checking Account domain entity.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { EntityId, type SignedMoney } from "@/value-objects"
import { ValidationError } from "@/errors"

export interface CheckingAccountProps {
  bankAccountId: EntityId
  date: Date
  value: SignedMoney
}

/**
 * @summary
 * Represents a checking account transaction of a bank account.
 *
 * @remarks
 * Must have bankAccountId, date, value. Instances immutable
 * after creation.
 */
export class CheckingAccount {
  private readonly _id?: EntityId
  private readonly props: Required<CheckingAccountProps>

  // ---------------------------------
  // PROPERTIES
  // ---------------------------------

  /**
   * @summary
   * Returns the unique identifier of the checking account.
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
   * Returns the bank account ID of the transaction.
   *
   * @remarks
   * Valid EntityId.
   *
   * @returns EntityId.
   */
  get bankAccountId(): EntityId {
    return this.props.bankAccountId
  }

  /**
   * @summary
   * Returns the date of the checking account transaction.
   *
   * @remarks
   * Required Date.
   *
   * @returns Transaction Date.
   */
  get date(): Date {
    return this.props.date
  }

  /**
   * @summary
   * Returns the value of the checking account transaction.
   *
   * @remarks
   * SignedMoney value.
   *
   * @returns SignedMoney.
   */
  get value(): SignedMoney {
    return this.props.value
  }

  // ---------------------------------
  // CONSTRUCTION
  // ---------------------------------

  /**
   * @summary
   * Creates a CheckingAccount instance.
   *
   * @remarks
   * Private constructor enforces factory method usage.
   *
   * @param props - Required transaction properties.
   * @param id - Optional unique identifier string.
   */
  private constructor(
    props: Required<CheckingAccountProps>,
    id?: string
  ) {
    this._id = id ? EntityId.create(id) : undefined
    this.props = Object.freeze(props)
  }

  // ---------------------------------
  // FACTORY
  // ---------------------------------

  /**
   * @summary
   * Creates a valid CheckingAccount from the props.
   *
   * @remarks
   * Validates bankAccountId, date, value.
   *
   * @param props - Properties required to create the account.
   * @param id - Optional unique identifier.
   *
   * @returns Valid CheckingAccount.
   *
   * @example
   * const TX = CheckingAccount.create({
   *   bankAccountId: EntityId.create(
   *     "ba57ad33-3d94-4a4a-9a6f-b3f916f7b4a2"
   *   ),
   *   date: new Date("2026-01-01T00:00:00.000Z"),
   *   value: SignedMoney.create("-123.45"),
   * });
   */
  public static create(
    props: CheckingAccountProps,
    id?: string
  ): CheckingAccount {
    if (
      !props.bankAccountId ||
      props.bankAccountId.trim() === ""
    ) {
      throw new ValidationError(
        "`CheckingAccount` must have a bank account id."
      )
    }
    if (!props.date) {
      throw new ValidationError(
        "`CheckingAccount` must have a date."
      )
    }
    if (!props.value) {
      throw new ValidationError(
        "`CheckingAccount` must have a value."
      )
    }

    const NORMALIZED_PROPS: Required<CheckingAccountProps> = {
      ...props,
    }

    return new CheckingAccount(NORMALIZED_PROPS, id)
  }

  // ---------------------------------
  // MUTATIONS
  // ---------------------------------

  /**
   * @summary
   * Updates the value of this checking account transaction.
   *
   * @remarks
   * Returns new CheckingAccount instance with updated value.
   *
   * @param value - New SignedMoney value.
   *
   * @returns Updated CheckingAccount.
   *
   * @example
   * const UPDATED = tx.updateValue(
   *   SignedMoney.create("-150.00")
   * );
   */
  public updateValue(value: SignedMoney): CheckingAccount {
    if (!value) {
      throw new ValidationError(
        "`CheckingAccount` must have a value."
      )
    }

    return new CheckingAccount(
      {
        ...this.props,
        value,
      },
      this._id
    )
  }

  // ---------------------------------
  // COMPARISON
  // ---------------------------------

  /**
   * @summary
   * Compares this CheckingAccount with another for equality.
   *
   * @remarks
   * Based on referential equality and unique ID.
   *
   * @param object - The CheckingAccount to compare against.
   *
   * @returns True when both IDs match.
   *
   * @example
   * const A = CheckingAccount.create(PROPS, ID);
   * const B = CheckingAccount.create(PROPS, ID);
   * A.equals(B); // true
   */
  public equals(object?: CheckingAccount | null): boolean {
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
