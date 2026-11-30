/**
 * @summary
 * Renders the Shared Error Panel UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import Link from "next/link"
import { IconAlertTriangle } from "@tabler/icons-react"

import { Button } from "@/presentation/ui/button"

import {
  SHARED_FEEDBACK_HOME_HREF,
  SHARED_ROUTE_ERROR,
} from "./settings/shared-feedback-labels.settings"
import { FormatErrorReference } from "./settings/shared-feedback-labels.presenter"
import { SharedFeedbackSurface } from "./shared-feedback-surface"

export interface SharedErrorPanelProps {
  /** Reference the framework attaches to the failure. */
  digest?: string
  /** Runs the framework's retry of the failed segment. */
  onRetry: () => void
  className?: string
}

/**
 * @summary
 * Renders the body of a route error boundary.
 *
 * @remarks
 * An error boundary is allowed to be a client component and to
 * receive only the error and the retry, so the markup itself
 * lives here and the boundary files in `app/` stay down to
 * naming the failure and wiring the retry.
 *
 * The retry is the primary action because the data behind the
 * screen is the part that failed, and asking for it again is
 * what usually answers. The digest is shown in full rather than
 * truncated: a support call needs the whole reference, and a
 * reader who does not need it is not slowed down by a line of
 * mono.
 *
 * @param props - Props of the route error panel.
 *
 * @returns The route error panel.
 *
 * @example
 * <SharedErrorPanel digest={error.digest} onRetry={reset} />
 */
function SharedErrorPanel({
  digest,
  onRetry,
  className,
}: SharedErrorPanelProps) {
  return (
    <SharedFeedbackSurface
      className={className}
      icon={<IconAlertTriangle />}
      title={SHARED_ROUTE_ERROR.TITLE}
      description={SHARED_ROUTE_ERROR.DESCRIPTION}
      reference={FormatErrorReference(digest)}
      actions={
        <>
          <Button onClick={onRetry}>
            {SHARED_ROUTE_ERROR.RETRY_LABEL}
          </Button>

          <Button
            variant="outline"
            render={<Link href={SHARED_FEEDBACK_HOME_HREF} />}
          >
            {SHARED_ROUTE_ERROR.BACK_LABEL}
          </Button>
        </>
      }
    />
  )
}

export { SharedErrorPanel }
