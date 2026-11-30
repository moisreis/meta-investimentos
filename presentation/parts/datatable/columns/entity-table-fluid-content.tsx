/**
 * @summary
 * Renders the Entity Table Fluid Content UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { ReactNode } from "react"
import { cn } from "cn"

export interface EntityTableFluidContentProps {
  children: ReactNode
  className?: string
}

/**
 * @summary
 * Wraps the content of a fluid entity table column.
 *
 * @remarks
 * The fluid column width is resolved by the screen sizing pass
 * and applied to the cell itself, so this wrapper only clips the
 * content to a single truncated line. Keeping the truncation
 * here stops wide values from spilling into the neighboring
 * columns when the space runs out.
 *
 * @param props - The rendered content.
 *
 * @returns The fluid column content wrapper.
 */
function EntityTableFluidContent({
  children,
  className,
}: EntityTableFluidContentProps) {
  return (
    <div className={cn("truncate", className)}>{children}</div>
  )
}

export { EntityTableFluidContent }
