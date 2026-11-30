/**
 * @summary
 * Defines the Date validation schema.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { z } from "zod"

// A calendar day, matching the `yyyy-MM-dd` contract of the
// shared date input and of the quota lookups.
const DATE_SCHEMA = z
  .string()
  .trim()
  .min(1, "Informe a data.")
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Informe uma data válida.")

export { DATE_SCHEMA }
