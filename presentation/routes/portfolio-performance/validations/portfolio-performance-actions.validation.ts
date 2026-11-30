/**
 * @summary
 * Defines the Portfolio Performance Actions validation schema.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { z } from "zod"

import { ID_SCHEMA } from "@/lib/validation/common.validation"
import { BuildStartPerformanceCalculationSchema } from "@/lib/validation/performance-calculation.validation"

// The payload accepted by the start portfolio performance
// calculation action. A null portfolio id means every
// portfolio of the session user, which is never read from
// here: the acting user comes from the resolved session.
const START_PORTFOLIO_PERFORMANCE_CALCULATION_SCHEMA =
  BuildStartPerformanceCalculationSchema({
    portfolioId: ID_SCHEMA.nullable(),
  })

// Values of the start portfolio performance calculation
// action payload.
type StartPortfolioPerformanceCalculationValues = z.infer<
  typeof START_PORTFOLIO_PERFORMANCE_CALCULATION_SCHEMA
>

// The payload accepted by the get portfolio performance
// calculation progress action.
const GET_PORTFOLIO_PERFORMANCE_CALCULATION_PROGRESS_SCHEMA =
  z.object({
    jobId: ID_SCHEMA,
  })

// Values of the get portfolio performance calculation
// progress action payload.
type GetPortfolioPerformanceCalculationProgressValues = z.infer<
  typeof GET_PORTFOLIO_PERFORMANCE_CALCULATION_PROGRESS_SCHEMA
>

// The payload accepted by the delete portfolio performance
// action.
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
  GET_PORTFOLIO_PERFORMANCE_CALCULATION_PROGRESS_SCHEMA,
  START_PORTFOLIO_PERFORMANCE_CALCULATION_SCHEMA,
  type BulkDeletePortfolioPerformancesValues,
  type DeletePortfolioPerformanceValues,
  type GetPortfolioPerformanceCalculationProgressValues,
  type StartPortfolioPerformanceCalculationValues,
}
