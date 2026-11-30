/**
 * @summary
 * Defines the Benchmark domain entity.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { EntityId } from "@/value-objects"
import { ValidationError } from "@/errors"

export interface BenchmarkProps {
  acronym: string
  name: string
  createdAt?: Date
}

/**
 * @summary
 * Represents an investment benchmark.
 *
 * @remarks
 * Must have acronym and name. Instances immutable after
 * creation.
 */
export class Benchmark {
  private readonly _id?: EntityId
  private readonly props: Required<BenchmarkProps>

  // ---------------------------------
  // PROPERTIES
  // ---------------------------------

  /**
   * @summary
   * Returns the unique identifier of the benchmark.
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
   * Returns the acronym of the benchmark.
   *
   * @remarks
   * Required string.
   *
   * @returns Acronym string.
   */
  get acronym(): string {
    return this.props.acronym
  }

  /**
   * @summary
   * Returns the name of the benchmark.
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
   * Returns the creation timestamp of the benchmark.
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
   * Creates a Benchmark instance.
   *
   * @remarks
   * Private constructor enforces factory method usage.
   *
   * @param props - Required benchmark properties.
   * @param id - Optional unique identifier string.
   */
  private constructor(
    props: Required<BenchmarkProps>,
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
   * Creates a valid Benchmark from the provided properties.
   *
   * @remarks
   * Validates acronym and name. createdAt defaults to current
   * time.
   *
   * @param props - Properties required to create the benchmark.
   * @param id - Optional unique identifier.
   *
   * @returns Valid Benchmark instance.
   *
   * @example
   * const BENCHMARK = Benchmark.create({
   *   acronym: "IBOV",
   *   name: "Ibovespa",
   * });
   */
  public static create(
    props: BenchmarkProps,
    id?: string
  ): Benchmark {
    if (!props.acronym || props.acronym.trim() === "") {
      throw new ValidationError(
        "`Benchmark` must have an acronym."
      )
    }
    if (!props.name || props.name.trim() === "") {
      throw new ValidationError("`Benchmark` must have a name.")
    }

    const NOW = new Date()

    const NORMALIZED_PROPS: Required<BenchmarkProps> = {
      ...props,
      createdAt: props.createdAt ?? NOW,
    }

    return new Benchmark(NORMALIZED_PROPS, id)
  }

  // ---------------------------------
  // MUTATIONS
  // ---------------------------------

  /**
   * @summary
   * Renames this benchmark.
   *
   * @remarks
   * Returns new Benchmark instance with updated name.
   *
   * @param name - New benchmark name.
   *
   * @returns Renamed benchmark.
   *
   * @example
   * const RENAMED = benchmark.rename("Ibovespa Total Return");
   */
  public rename(name: string): Benchmark {
    if (!name || name.trim() === "") {
      throw new ValidationError("`Benchmark` must have a name.")
    }

    return new Benchmark(
      {
        ...this.props,
        name,
      },
      this._id
    )
  }

  /**
   * @summary
   * Changes the acronym of this benchmark.
   *
   * @remarks
   * Returns new Benchmark instance with updated acronym.
   *
   * @param acronym - New benchmark acronym.
   *
   * @returns Acronym updated.
   *
   * @example
   * const RECODED = benchmark.changeAcronym("IBX");
   */
  public changeAcronym(acronym: string): Benchmark {
    if (!acronym || acronym.trim() === "") {
      throw new ValidationError(
        "`Benchmark` must have an acronym."
      )
    }

    return new Benchmark(
      {
        ...this.props,
        acronym,
      },
      this._id
    )
  }

  // ---------------------------------
  // COMPARISON
  // ---------------------------------

  /**
   * @summary
   * Compares this Benchmark with another for equality.
   *
   * @remarks
   * Based on referential equality and unique ID.
   *
   * @param object - The Benchmark to compare against.
   *
   * @returns True when both IDs match.
   *
   * @example
   * const A = Benchmark.create(PROPS, ID);
   * const B = Benchmark.create(PROPS, ID);
   * A.equals(B); // true
   */
  public equals(object?: Benchmark | null): boolean {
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
