/**
 * @summary
 * Renders the Main Content Area UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { cn } from "cn"

interface MainContentAreaProps {
  children: React.ReactNode
  className?: string
}

export function MainContentArea({
  children,
  className,
}: MainContentAreaProps) {
  return (
    <main
      className={cn(
        "flex h-svh w-full flex-col overflow-hidden",
        className
      )}
    >
      {children}
    </main>
  )
}
