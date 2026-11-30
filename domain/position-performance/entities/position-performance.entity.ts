/**
 * @summary
 * Defines the Position Performance domain entity.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import {
  EntityId,
  type PositiveMoney,
  type QuotaQuantity,
  type SignedMoney,
  type SignedPercentage,
} from "@/value-objects"
import { ValidationError } from "@/errors"

export interface PositionPerformanceProps {
  positionId: EntityId
  date: Date
  quotasHeld: QuotaQuantity
  patrimony: PositiveMoney
  applicationTotal: PositiveMoney
  redemptionTotal: PositiveMoney
  cashFlowNet: SignedMoney
  earnings: SignedMoney
  returnDaily: SignedPercentage
  returnMonthly?: SignedPercentage | null
  returnYearly?: SignedPercentage | null
  returnLast12m?: SignedPercentage | null
  allocation: SignedPercentage
  createdAt?: Date
}

/**
 * @summary
 * Represents the performance of a position on a given date.
 *
 * @remarks
 * Must have positionId, date, quotasHeld, patrimony, totals,
 * cashFlowNet, earnings, returnDaily. Instances immutable after
 * creation.
 */
export class PositionPerformance {
  private readonly _id?: EntityId
  private readonly props: Required<PositionPerformanceProps>

  // ---------------------------------
  // PROPERTIES
  // ---------------------------------

  /**
   * @summary
   * Returns the unique identifier of the position performance.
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
   * Returns the position ID of the performance.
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
   * Returns the date of the performance.
   *
   * @remarks
   * Required Date.
   *
   * @returns Performance Date.
   */
  get date(): Date {
    return new Date(this.props.date)
  }

  /**
   * @summary
   * Returns the total quotas held by the position.
   *
   * @remarks
   * QuotaQuantity value.
   *
   * @returns QuotaQuantity.
   */
  get quotasHeld(): QuotaQuantity {
    return this.props.quotasHeld
  }

  /**
   * @summary
   * Returns the patrimony of the position.
   *
   * @remarks
   * PositiveMoney value.
   *
   * @returns PositiveMoney.
   */
  get patrimony(): PositiveMoney {
    return this.props.patrimony
  }

  /**
   * @summary
   * Returns the application total of the position.
   *
   * @remarks
   * PositiveMoney value.
   *
   * @returns PositiveMoney.
   */
  get applicationTotal(): PositiveMoney {
    return this.props.applicationTotal
  }

  /**
   * @summary
   * Returns the redemption total of the position.
   *
   * @remarks
   * PositiveMoney value.
   *
   * @returns PositiveMoney.
   */
  get redemptionTotal(): PositiveMoney {
    return this.props.redemptionTotal
  }

  /**
   * @summary
   * Returns the net cash flow of the position.
   *
   * @remarks
   * SignedMoney value.
   *
   * @returns SignedMoney.
   */
  get cashFlowNet(): SignedMoney {
    return this.props.cashFlowNet
  }

  /**
   * @summary
   * Returns the earnings of the position.
   *
   * @remarks
   * SignedMoney value.
   *
   * @returns SignedMoney.
   */
  get earnings(): SignedMoney {
    return this.props.earnings
  }

  /**
   * @summary
   * Returns the daily return of the position.
   *
   * @remarks
   * SignedPercentage value.
   *
   * @returns SignedPercentage.
   */
  get returnDaily(): SignedPercentage {
    return this.props.returnDaily
  }

  /**
   * @summary
   * Returns the monthly return of the position.
   *
   * @remarks
   * Nullable SignedPercentage.
   *
   * @returns SignedPercentage or null.
   */
  get returnMonthly(): SignedPercentage | null {
    return this.props.returnMonthly
  }

  /**
   * @summary
   * Returns the yearly return of the position.
   *
   * @remarks
   * Nullable SignedPercentage.
   *
   * @returns SignedPercentage or null.
   */
  get returnYearly(): SignedPercentage | null {
    return this.props.returnYearly
  }

  /**
   * @summary
   * Returns the return of the position over the last 12 months.
   *
   * @remarks
   * Nullable SignedPercentage.
   *
   * @returns SignedPercentage or null.
   */
  get returnLast12m(): SignedPercentage | null {
    return this.props.returnLast12m
  }

  /**
   * @summary
   * Returns the allocation of the position.
   *
   * @remarks
   * SignedPercentage value.
   *
   * @returns SignedPercentage.
   */
  get allocation(): SignedPercentage {
    return this.props.allocation
  }

  /**
   * @summary
   * Returns the creation timestamp of the position performance.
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
   * Creates a PositionPerformance instance.
   *
   * @remarks
   * Private constructor enforces factory method usage.
   *
   * @param props - Required performance properties.
   * @param id - Optional unique identifier string.
   */
  private constructor(
    props: Required<PositionPerformanceProps>,
    id?: string
  ) {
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
   * Creates a valid PositionPerformance from the props.
   *
   * @remarks
   * Validates required fields. Optional returns default to null.
   * createdAt defaults to current time.
   *
   * @param props - Properties for the performance.
   * @param id - Optional unique identifier.
   *
   * @returns Valid Position snapshot.
   *
   * @example
   * const PERF = PositionPerformance.create({
   *   positionId: EntityId.create(
   *     "ba57ad33-3d94-4a4a-9a6f-b3f916f7b4a2"
   *   ),
   *   date: new Date("2026-01-01"),
   *   quotasHeld: QuotaQuantity.create("1000"),
   *   patrimony: PositiveMoney.create("50000"),
   *   applicationTotal: PositiveMoney.create("10000"),
   *   redemptionTotal: PositiveMoney.create("5000"),
   *   cashFlowNet: SignedMoney.create("5000"),
   *   earnings: SignedMoney.create("1000"),
   *   returnDaily: SignedPercentage.create("0.5"),
   *   allocation: SignedPercentage.create("10"),
   * });
   */
  public static create(
    props: PositionPerformanceProps,
    id?: string
  ): PositionPerformance {
    if (!props.positionId || props.positionId.trim() === "") {
      throw new ValidationError(
        "`PositionPerformance` must have a position id."
      )
    }
    if (!props.date) {
      throw new ValidationError(
        "`PositionPerformance` must have a date."
      )
    }
    if (!props.quotasHeld) {
      throw new ValidationError(
        "`PositionPerformance` must have quotas held."
      )
    }
    if (!props.patrimony) {
      throw new ValidationError(
        "`PositionPerformance` must have patrimony."
      )
    }
    if (!props.applicationTotal) {
      throw new ValidationError(
        "`PositionPerformance` must have an application total."
      )
    }
    if (!props.redemptionTotal) {
      throw new ValidationError(
        "`PositionPerformance` must have a redemption total."
      )
    }
    if (!props.cashFlowNet) {
      throw new ValidationError(
        "`PositionPerformance` must have cash flow net."
      )
    }
    if (!props.earnings) {
      throw new ValidationError(
        "`PositionPerformance` must have earnings."
      )
    }
    if (!props.returnDaily) {
      throw new ValidationError(
        "`PositionPerformance` must have a daily return."
      )
    }
    if (!props.allocation) {
      throw new ValidationError(
        "`PositionPerformance` must have an allocation."
      )
    }

    const NOW = new Date()

    const NORMALIZED_PROPS: Required<PositionPerformanceProps> =
      {
        ...props,
        returnMonthly: props.returnMonthly ?? null,
        returnYearly: props.returnYearly ?? null,
        returnLast12m: props.returnLast12m ?? null,
        createdAt: props.createdAt ?? NOW,
      }

    return new PositionPerformance(NORMALIZED_PROPS, id)
  }

  // ---------------------------------
  // COMPARISON
  // ---------------------------------

  /**
   * @summary
   * Compares this PositionPerformance with another for equality.
   *
   * @remarks
   * Based on referential equality and unique ID.
   *
   * @param object - The PositionPerformance to compare against.
   *
   * @returns True when both IDs match.
   *
   * @example
   * const A = PositionPerformance.create(PROPS, ID);
   * const B = PositionPerformance.create(PROPS, ID);
   * A.equals(B); // true
   */
  public equals(object?: PositionPerformance | null): boolean {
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
