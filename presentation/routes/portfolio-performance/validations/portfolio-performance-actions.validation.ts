import { z } from "zod"

import { ID_SCHEMA } from "@/lib/validation/common.validation"

/**
 * @summary
 * The payload accepted by the delete portfolio performance
 * action.
 *
 * @author Moisés Reis
 *
 * @date 2026-09-26
 */
const DELETE_PORTFOLIO_PERFORMANCE_SCHEMA = z.object({
  performanceId: ID_SCHEMA,
})

// Values of the delete portfolio performance action payload.
type DeletePortfolioPerformanceValues = z.infer<
  typeof DELETE_PORTFOLIO_PERFORMANCE_SCHEMA
>

// The payload accepted by the bulk delete portfolio
// performances action.
const BULK_DELETE_PORTFOLIO_PERFORMANCES_SCHEMA = z.object({
  performanceIds: z
    .array(ID_SCHEMA)
    .min(1, "Selecione ao menos uma performance.")
    .max(500, "Selecione menos de 500 performances."),
})

// Values of the bulk delete portfolio performances action
// payload.
type BulkDeletePortfolioPerformancesValues = z.infer<
  typeof BULK_DELETE_PORTFOLIO_PERFORMANCES_SCHEMA
>

export {
  BULK_DELETE_PORTFOLIO_PERFORMANCES_SCHEMA,
  DELETE_PORTFOLIO_PERFORMANCE_SCHEMA,
  type BulkDeletePortfolioPerformancesValues,
  type DeletePortfolioPerformanceValues,
}
