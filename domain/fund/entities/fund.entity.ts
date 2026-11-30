/**
 * @summary
 * Defines the Fund domain entity.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import {
  type CNPJ,
  EntityId,
  type SignedPercentage,
} from "@/value-objects"
import { ValidationError } from "@/errors"

export interface FundProps {
  cnpj: CNPJ
  name: string
  administrationFee?: SignedPercentage | null
  performanceFee?: SignedPercentage | null
  bankId: EntityId
  benchmarkId?: EntityId | null
  normId?: EntityId | null
  categoryId?: EntityId | null
  createdAt?: Date
  updatedAt?: Date
}

/**
 * @summary
 * Represents an investment fund.
 *
 * @remarks
 * Must have **CNPJ**, name, bankId. Instances immutable after
 * creation.
 */
export class Fund {
  private readonly _id?: EntityId
  private readonly props: Required<FundProps>

  // ---------------------------------
  // PROPERTIES
  // ---------------------------------

  /**
   * @summary
   * Returns the unique identifier of the fund.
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
   * Returns the **CNPJ** of the fund.
   *
   * @remarks
   * Valid **CNPJ** value object.
   *
   * @returns The **CNPJ**.
   */
  get cnpj(): CNPJ {
    return this.props.cnpj
  }

  /**
   * @summary
   * Returns the name of the fund.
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
   * Returns the administration fee of the fund.
   *
   * @remarks
   * Nullable SignedPercentage.
   *
   * @returns SignedPercentage or null.
   */
  get administrationFee(): SignedPercentage | null {
    return this.props.administrationFee
  }

  /**
   * @summary
   * Returns the performance fee of the fund.
   *
   * @remarks
   * Nullable SignedPercentage.
   *
   * @returns SignedPercentage or null.
   */
  get performanceFee(): SignedPercentage | null {
    return this.props.performanceFee
  }

  /**
   * @summary
   * Returns the bank ID of the fund.
   *
   * @remarks
   * Valid EntityId.
   *
   * @returns EntityId.
   */
  get bankId(): EntityId {
    return this.props.bankId
  }

  /**
   * @summary
   * Returns the benchmark ID of the fund.
   *
   * @remarks
   * Nullable EntityId.
   *
   * @returns EntityId or null.
   */
  get benchmarkId(): EntityId | null {
    return this.props.benchmarkId
  }

  /**
   * @summary
   * Returns the norm ID of the fund.
   *
   * @remarks
   * Nullable EntityId.
   *
   * @returns EntityId or null.
   */
  get normId(): EntityId | null {
    return this.props.normId
  }

  /**
   * @summary
   * Returns the category ID of the fund.
   *
   * @remarks
   * Nullable EntityId.
   *
   * @returns EntityId or null.
   */
  get categoryId(): EntityId | null {
    return this.props.categoryId
  }

  /**
   * @summary
   * Returns the creation timestamp of the fund.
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
   * Returns the last update timestamp of the fund.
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
   * Creates a Fund instance.
   *
   * @remarks
   * Private constructor enforces factory method usage.
   *
   * @param props - Required fund properties.
   * @param id - Optional unique identifier string.
   */
  private constructor(props: Required<FundProps>, id?: string) {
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
   * Creates a valid Fund from the provided properties.
   *
   * @remarks
   * Validates **CNPJ**, name, bankId. Optional fields default to
   * null. Timestamps default to current time.
   *
   * @param props - Properties required to create the fund.
   * @param id - Optional unique identifier.
   *
   * @returns Valid Fund.
   *
   * @example
   * const FUND = Fund.create({
   *   cnpj: CNPJ.create("00.000.000/0001-91"),
   *   name: "Fundo Exemplo",
   *   bankId: EntityId.create(
   *     "ba57ad33-3d94-4a4a-9a6f-b3f916f7b4a2"
   *   ),
   * });
   */
  public static create(props: FundProps, id?: string): Fund {
    if (!props.cnpj) {
      throw new ValidationError("`Fund` must have a cnpj.")
    }
    if (!props.name || props.name.trim() === "") {
      throw new ValidationError("`Fund` must have a name.")
    }
    if (!props.bankId || props.bankId.trim() === "") {
      throw new ValidationError("`Fund` must have a bank id.")
    }

    const NOW = new Date()

    const NORMALIZED_PROPS: Required<FundProps> = {
      ...props,
      administrationFee: props.administrationFee ?? null,
      performanceFee: props.performanceFee ?? null,
      benchmarkId: props.benchmarkId ?? null,
      normId: props.normId ?? null,
      categoryId: props.categoryId ?? null,
      createdAt: props.createdAt ?? NOW,
      updatedAt: props.updatedAt ?? NOW,
    }

    return new Fund(NORMALIZED_PROPS, id)
  }

  // ---------------------------------
  // MUTATIONS
  // ---------------------------------

  /**
   * @summary
   * Updates the mutable profile fields of this fund.
   *
   * @remarks
   * Only provided fields changed. Undefined keeps the current
   * value; null clears the field.
   *
   * @param options - Fields to update.
   * @param now - Update timestamp (optional, defaults to now).
   *
   * @returns Updated Fund.
   *
   * @example
   * const UPDATED = fund.update({
   *   name: "Novo Nome",
   *   administrationFee: SignedPercentage.create("1.5"),
   *   benchmarkId: null,
   * });
   */
  public update(
    options: {
      name?: string
      administrationFee?: SignedPercentage | null
      performanceFee?: SignedPercentage | null
      benchmarkId?: EntityId | null
      normId?: EntityId | null
      categoryId?: EntityId | null
    },
    now?: Date
  ): Fund {
    if (
      options.name !== undefined &&
      options.name.trim() === ""
    ) {
      throw new ValidationError("`Fund` must have a name.")
    }

    const NOW = now ?? new Date()

    return new Fund(
      {
        ...this.props,
        name: options.name ?? this.props.name,
        administrationFee:
          options.administrationFee === undefined
            ? this.props.administrationFee
            : options.administrationFee,
        performanceFee:
          options.performanceFee === undefined
            ? this.props.performanceFee
            : options.performanceFee,
        benchmarkId:
          options.benchmarkId === undefined
            ? this.props.benchmarkId
            : options.benchmarkId,
        normId:
          options.normId === undefined
            ? this.props.normId
            : options.normId,
        categoryId:
          options.categoryId === undefined
            ? this.props.categoryId
            : options.categoryId,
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
   * Compares this Fund with another for equality.
   *
   * @remarks
   * Based on referential equality and unique ID.
   *
   * @param object - The Fund to compare against.
   *
   * @returns True when both IDs match.
   *
   * @example
   * const A = Fund.create(PROPS, ID);
   * const B = Fund.create(PROPS, ID);
   * A.equals(B); // true
   */
  public equals(object?: Fund | null): boolean {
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
