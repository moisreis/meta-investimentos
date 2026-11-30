/**
 * @summary
 * Describes Inflation Benchmark.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Acronym of the benchmark whose recorded rates supply the
// monthly inflation index (IPCA) behind the portfolio target.
//
// The benchmark registry is operator-managed, so the acronym
// is a convention rather than a schema constraint: rename the
// index here when the portfolio records it under another key.
export const INFLATION_BENCHMARK_ACRONYM = "IPCA"
