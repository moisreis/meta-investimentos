/**
 * @summary
 * Implements the Benchmark repository.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { asc, desc, eq, inArray } from "drizzle-orm"
import type {
  PgAsyncDatabase,
  PgQueryResultHKT,
} from "drizzle-orm/pg-core"

import { Benchmark } from "@domain/benchmark/entities/benchmark.entity"
import type { IBenchmark } from "@domain/benchmark/interfaces/benchmark.interface"
import type { EntityId } from "@/value-objects"
import {
  ToDomain,
  ToInsert,
  ToUpdate,
} from "../mappers/benchmark.mapper"
import { benchmark } from "@db-schemas/benchmark.schema"
import { NotFoundError } from "@errors/not-found.error"

export type DbClient = PgAsyncDatabase<PgQueryResultHKT>

/**
 * @summary
 * Implements the benchmark persistence contract.
 *
 * @remarks
 * Maps `benchmark` rows to `Benchmark` entities and back.
 * Lookups rely on the primary key and the acronym index.
 *
 * @example
 * const REPO = new BenchmarkRepository(DB_CLIENT);
 */
export class BenchmarkRepository implements IBenchmark {
  private readonly db: DbClient

  /**
   * @summary
   * Binds the repository to a database client.
   *
   * @remarks
   * The client runs every query issued by the repository.
   *
   * @param db - The **Drizzle** database client.
   *
   * @example
   * const REPO = new BenchmarkRepository(DB_CLIENT);
   */
  constructor(db: DbClient) {
    this.db = db
  }

  /**
   * @summary
   * Retrieves the benchmark with the provided id.
   *
   * @remarks
   * Returns `null` when no row matches the id.
   *
   * @param id - The unique identifier of the benchmark.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const BENCH = await BENCHMARK_REPO.findById(ID);
   */
  async findById(id: EntityId): Promise<Benchmark | null> {
    const [ROW] = await this.db
      .select()
      .from(benchmark)
      .where(eq(benchmark.id, id))
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Retrieves all benchmarks, optionally paginated.
   *
   * @remarks
   * Results are ordered by name ascending. Every row is returned
   * unless `limit` is provided.
   *
   * @param options - Optional pagination parameters.
   *
   * @returns The matching benchmarks.
   *
   * @example
   * const ALL = await BENCHMARK_REPO.findAll({
   *   limit: 50,
   *   offset: 0,
   * });
   */
  async findAll(options?: {
    limit?: number
    offset?: number
  }): Promise<Benchmark[]> {
    const QUERY = this.db
      .select()
      .from(benchmark)
      .orderBy(asc(benchmark.name))

    // Returns every row unless the caller asks for a
    // window. A paginated caller must always set limit,
    // because offset is only valid alongside it.
    const ROWS =
      options?.limit === undefined
        ? await QUERY
        : await QUERY.limit(options.limit).offset(
            options.offset ?? 0
          )

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves all benchmarks with any of the provided ids.
   *
   * @remarks
   * Batched lookup avoids an N+1 query pattern. Returns an empty
   * array when no ids match.
   *
   * @param ids - The ids of the benchmarks.
   *
   * @returns The matching benchmarks.
   *
   * @example
   * const BENCHES = await BENCHMARK_REPO
   *   .findAllByIds(IDS);
   */
  async findAllByIds(ids: EntityId[]): Promise<Benchmark[]> {
    if (ids.length === 0) {
      return []
    }

    const ROWS = await this.db
      .select()
      .from(benchmark)
      .where(inArray(benchmark.id, ids))

    return ROWS.map((row) => ToDomain(row))
  }

  /**
   * @summary
   * Retrieves the benchmark with the provided acronym.
   *
   * @remarks
   * The unique constraint covers the acronym/name pair, so the
   * acronym alone may match several rows. The most recently
   * created one wins.
   *
   * @param acronym - The acronym of the benchmark.
   *
   * @returns The entity or `null`.
   *
   * @example
   * const BENCH = await BENCHMARK_REPO
   *   .findByAcronym("CDI");
   */
  async findByAcronym(
    acronym: string
  ): Promise<Benchmark | null> {
    const [ROW] = await this.db
      .select()
      .from(benchmark)
      .where(eq(benchmark.acronym, acronym))
      .orderBy(desc(benchmark.createdAt))
      .limit(1)

    return ROW ? ToDomain(ROW) : null
  }

  /**
   * @summary
   * Persists the provided benchmark.
   *
   * @remarks
   * Inserts a new row when the entity has no id. Updates the
   * existing row otherwise.
   *
   * @param persisted - The benchmark to persist.
   *
   * @returns The persisted entity.
   *
   * @example
   * const SAVED = await BENCHMARK_REPO.save(BENCH);
   */
  async save(persisted: Benchmark): Promise<Benchmark> {
    if (persisted.id) {
      const [ROW] = await this.db
        .update(benchmark)
        .set(ToUpdate(persisted))
        .where(eq(benchmark.id, persisted.id))
        .returning()

      if (!ROW) {
        throw new NotFoundError(
          `Benchmark with id ${persisted.id} was not found.`
        )
      }

      return ToDomain(ROW)
    }

    const [ROW] = await this.db
      .insert(benchmark)
      .values(ToInsert(persisted))
      .returning()

    return ToDomain(ROW)
  }

  /**
   * @summary
   * Removes the benchmark with the provided id.
   *
   * @remarks
   * Resolves when the row is removed.
   *
   * @param id - The unique identifier of the benchmark.
   *
   * @example
   * await BENCHMARK_REPO.delete(ID);
   */
  async delete(id: EntityId): Promise<void> {
    await this.db.delete(benchmark).where(eq(benchmark.id, id))
  }
}
