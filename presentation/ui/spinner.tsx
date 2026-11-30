/**
 * @summary
 * Renders the Spinner UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { cn } from "cn"
import { IconLoader } from "@tabler/icons-react"

function Spinner({
  className,
  ...props
}: React.ComponentProps<"svg">) {
  return (
    <IconLoader
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  )
}

export { Spinner }
