/**
 * @summary
 * Renders the Entity Norm Allocations summary.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { NormPortfolioAllocation } from "@/presentation/types/norms-portfolio.types"

import type { EntityNormAllocationsCopy } from "./entity-norm-allocations.types"

interface EntityNormAllocationsSummaryProps {
  // The norms already attached to the entity.
  allocations: NormPortfolioAllocation[]

  // Heading and row text of the summary.
  copy: EntityNormAllocationsCopy
}

/**
 * @summary
 * Lists the attached norms and the bounds typed for each one.
 *
 * @param props - Props of the summary under the trigger.
 *
 * @returns The summary, or nothing when no norm is attached.
 */
function EntityNormAllocationsSummary({
  allocations,
  copy,
}: EntityNormAllocationsSummaryProps) {
  if (allocations.length === 0) return null

  return (
    <div className="flex flex-col gap-2 rounded-lg border bg-muted/30 p-3">
      <p className="text-xs font-medium">
        {copy.SUMMARY_TITLE(allocations.length)}
      </p>
      <ul className="flex flex-col gap-1">
        {allocations.map((row) => (
          <li
            key={row.normId}
            data-slot="norm-allocations-summary"
            className="flex items-center justify-between gap-2 text-xs"
          >
            <span className="truncate">
              {row.normName} ({copy.ARTICLE_PREFIX}{" "}
              {row.articleNumber})
            </span>
            <span className="shrink-0 text-muted-foreground">
              {copy.SUMMARY_BOUNDS(row)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { EntityNormAllocationsSummary }
