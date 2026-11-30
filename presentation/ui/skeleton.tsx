/**
 * @summary
 * Renders the Skeleton UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { cn } from "cn"

function Skeleton({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-pulse rounded-md bg-muted",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
