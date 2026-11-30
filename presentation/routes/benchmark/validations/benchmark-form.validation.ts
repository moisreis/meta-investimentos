/**
 * @summary
 * Defines the Benchmark Form validation schema.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { z } from "zod"

/**
 * @summary
 * Validates the benchmark add/edit form fields with **Zod**.
 */
const BENCHMARK_FORM_SCHEMA = z.object({
  acronym: z.string().trim().min(1, "Informe a sigla."),
  name: z.string().trim().min(1, "Informe o nome."),
})

export { BENCHMARK_FORM_SCHEMA }
