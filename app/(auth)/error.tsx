/**
 * @summary
 * Renders the Error UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useEffect } from "react"

import { SharedErrorPanel } from "@/presentation/parts/feedback/shared-error-panel"

/**
 * @summary
 * Catches a failure thrown by an authentication screen.
 *
 * @remarks
 * The authentication group has no shared frame, so the panel
 * renders directly on the document background.
 *
 * @param props - Props of the authentication boundary.
 *
 * @returns The failed authentication screen.
 */
export default function AuthError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("[AuthError] an auth screen failed.", error)
  }, [error])

  return (
    <main className="flex min-h-svh w-full flex-col bg-background">
      <SharedErrorPanel digest={error.digest} onRetry={reset} />
    </main>
  )
}
