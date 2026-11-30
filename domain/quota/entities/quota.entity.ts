/**
 * @summary
 * Defines the Quota domain entity.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { EntityId, type QuotaPrice } from "@/value-objects"
import { ValidationError } from "@/errors"

export interface QuotaProps {
  fundId: EntityId
  date: Date
  price: QuotaPrice
  createdAt?: Date
}

/**
 * @summary
 * Represents the unit price of a fund on a given date.
 *
 * @remarks
 * Must have fundId, date, price. Instances immutable after
 * creation.
 */
export class Quota {
  private readonly _id?: EntityId
  private readonly props: Required<QuotaProps>

  // ---------------------------------
  // PROPERTIES
  // ---------------------------------

  /**
   * @summary
   * Returns the unique identifier of the quota.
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
   * Returns the fund ID of the quota.
   *
   * @remarks
   * Valid EntityId.
   *
   * @returns EntityId.
   */
  get fundId(): EntityId {
    return this.props.fundId
  }

  /**
   * @summary
   * Returns the date the quota refers to.
   *
   * @remarks
   * Required Date.
   *
   * @returns Quota Date.
   */
  get date(): Date {
    return new Date(this.props.date)
  }

  /**
   * @summary
   * Returns the price of the quota.
   *
   * @remarks
   * QuotaPrice value.
   *
   * @returns QuotaPrice.
   */
  get price(): QuotaPrice {
    return this.props.price
  }

  /**
   * @summary
   * Returns the creation timestamp of the quota.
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
   * Creates a Quota instance.
   *
   * @remarks
   * Private constructor enforces factory method usage.
   *
   * @param props - Required quota properties.
   * @param id - Optional unique identifier string.
   */
  private constructor(props: Required<QuotaProps>, id?: string) {
    this._id = id ? EntityId.create(id) : undefined
    this.props = Object.freeze({
      ...props,
      date: new Date(props.date),
      createdAt: new Date(props.createdAt),
    })
  }

  // ---------------------------------
  // FACTORY
  // ---------------------------------

  /**
   * @summary
   * Creates a valid Quota from the provided properties.
   *
   * @remarks
   * Validates fundId, date, price. createdAt defaults to now.
   *
   * @param props - Properties required to create the quota.
   * @param id - Optional unique identifier.
   *
   * @returns Valid Quota.
   *
   * @example
   * const QUOTA = Quota.create({
   *   fundId: EntityId.create(
   *     "ba57ad33-3d94-4a4a-9a6f-b3f916f7b4a2"
   *   ),
   *   date: new Date("2026-01-01"),
   *   price: QuotaPrice.create("4.50"),
   * });
   */
  public static create(props: QuotaProps, id?: string): Quota {
    if (!props.fundId || props.fundId.trim() === "") {
      throw new ValidationError("`Quota` must have a fund id.")
    }
    if (!props.date) {
      throw new ValidationError("`Quota` must have a date.")
    }
    if (!props.price) {
      throw new ValidationError("`Quota` must have a price.")
    }

    const NOW = new Date()

    const NORMALIZED_PROPS: Required<QuotaProps> = {
      ...props,
      createdAt: props.createdAt ?? NOW,
    }

    return new Quota(NORMALIZED_PROPS, id)
  }

  // ---------------------------------
  // MUTATIONS
  // ---------------------------------

  /**
   * @summary
   * Updates the price of this quota.
   *
   * @remarks
   * Returns new Quota instance with updated price.
   *
   * @param price - New QuotaPrice.
   *
   * @returns Updated Quota.
   *
   * @example
   * const UPDATED = quota.updatePrice(
   *   QuotaPrice.create("4.55")
   * );
   */
  public updatePrice(price: QuotaPrice): Quota {
    if (!price) {
      throw new ValidationError("`Quota` must have a price.")
    }

    return new Quota(
      {
        ...this.props,
        price,
      },
      this._id
    )
  }

  // ---------------------------------
  // COMPARISON
  // ---------------------------------

  /**
   * @summary
   * Compares this Quota with another for equality.
   *
   * @remarks
   * Based on referential equality and unique ID.
   *
   * @param object - The Quota to compare against.
   *
   * @returns True when both IDs match.
   *
   * @example
   * const A = Quota.create(PROPS, ID);
   * const B = Quota.create(PROPS, ID);
   * A.equals(B); // true
   */
  public equals(object?: Quota | null): boolean {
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
