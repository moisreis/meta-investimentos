/**
 * @summary
 * Defines the Quota Actions validation schema.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { z } from "zod"

import { CVM_IMPORT_WINDOWS } from "@/lib/quota/cvm-import-window"
import { ID_SCHEMA } from "@/lib/validation/common.validation"

/**
 * @summary
 * The import windows the CVM import understands. A payload
 * carrying anything else never reaches the import plan builder,
 * so a crafted request cannot ask for an unbounded period.
 */
const CVM_IMPORT_WINDOW_SCHEMA = z.enum(CVM_IMPORT_WINDOWS, {
  error: "Período de importação inválido.",
})

/**
 * @summary
 * The payload accepted by the get quota dates action.
 */
const GET_QUOTA_DATES_SCHEMA = z.object({
  fundId: ID_SCHEMA,
})

// Values of the get quota dates action payload.
type GetQuotaDatesValues = z.infer<typeof GET_QUOTA_DATES_SCHEMA>

// The payload accepted by the start quota import action.
const START_QUOTA_IMPORT_SCHEMA = z.object({
  window: CVM_IMPORT_WINDOW_SCHEMA,
})

// Values of the start quota import action payload.
type StartQuotaImportValues = z.infer<
  typeof START_QUOTA_IMPORT_SCHEMA
>

// The payload accepted by the get quota import progress
// action.
const GET_QUOTA_IMPORT_PROGRESS_SCHEMA = z.object({
  jobId: ID_SCHEMA,
})

// Values of the get quota import progress action payload.
type GetQuotaImportProgressValues = z.infer<
  typeof GET_QUOTA_IMPORT_PROGRESS_SCHEMA
>

export {
  CVM_IMPORT_WINDOW_SCHEMA,
  GET_QUOTA_DATES_SCHEMA,
  GET_QUOTA_IMPORT_PROGRESS_SCHEMA,
  START_QUOTA_IMPORT_SCHEMA,
  type GetQuotaDatesValues,
  type GetQuotaImportProgressValues,
  type StartQuotaImportValues,
}
