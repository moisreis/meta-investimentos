/**
 * @summary
 * Defines the Common validation schema.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { z } from "zod"

// Identifies a row of any entity. Trimmed, so a padded id
// from a hand-crafted request cannot slip past the check.
const ID_SCHEMA = z
  .string()
  .trim()
  .min(1, "Informe o identificador.")

export { ID_SCHEMA }
