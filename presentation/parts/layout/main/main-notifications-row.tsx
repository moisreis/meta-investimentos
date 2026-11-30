/**
 * @summary
 * Renders one row of the main notifications dropdown.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IconCheck, IconX } from "@tabler/icons-react"
import { cn } from "cn"

import { PRESENTER_FALLBACK } from "@/presentation/constants/presenter.constants"
import { Badge } from "@/presentation/ui/badge"
import { Button } from "@/presentation/ui/button"

import { FormatAuditAction } from "@/presentation/parts/audit/shared-format-audit-action.helper"
import { FormatAuditEntity } from "@/presentation/parts/audit/shared-format-audit-entity.helper"

import { FormatMoment } from "./main-notifications-moment.presenter"
import type { Notification } from "./main-notifications-context"

interface NotificationRowProps {
  // The entry to render.
  notification: Notification

  // Acknowledges one entry without dropping it.
  onMarkAsRead: (id: string) => void

  // Drops one entry from the session list.
  onRemove: (id: string) => void
}

/**
 * @summary
 * Renders one line of the register.
 *
 * @remarks
 * The line splits into three slots: the gutter carries the
 * moment in tabular figures so the hours stack into a column,
 * the body names what happened, and the actions sit at the right
 * edge where they stay reachable by keyboard without ever being
 * the first thing the eye lands on.
 *
 * An entry still waiting on the user is struck in ink — a margin
 * rule at the left edge and a full-strength record name — while
 * an entry already read drops to the muted tone. The badge keeps
 * its own colour either way, because the audit log screen words
 * the same act with the same badge and neither surface may take
 * it away.
 */
function NotificationRow({
  notification,
  onMarkAsRead,
  onRemove,
}: NotificationRowProps) {
  const ACTION = FormatAuditAction(notification.action)
  const UNREAD = !notification.read
  const ENTITY = FormatAuditEntity(notification.entity)
  const KNOWN_ACTOR = notification.actor !== PRESENTER_FALLBACK

  return (
    <li className="relative border-b border-border last:border-b-0">
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0 left-0 w-0.5 transition-colors duration-150",
          UNREAD ? "bg-foreground" : "bg-transparent"
        )}
      />

      <div className="flex items-start gap-2 px-3 py-2.5">
        <time
          dateTime={notification.timestamp.toISOString()}
          className={cn(
            "w-11 shrink-0 text-xs leading-6 tabular-nums",
            "transition-colors duration-150",
            UNREAD ? "text-foreground" : "text-muted-foreground"
          )}
        >
          {FormatMoment(notification.timestamp)}
        </time>

        <div className="min-w-0 flex-1">
          <div className="flex min-h-6 flex-wrap items-center gap-x-1.5 gap-y-1">
            <Badge variant={ACTION.variant}>
              {ACTION.label}
            </Badge>
            <span className="text-xs text-muted-foreground">
              {ENTITY}
              {notification.entityName ? (
                <span
                  className={cn(
                    "font-medium transition-colors duration-150",
                    UNREAD && "text-foreground"
                  )}
                >
                  {" "}
                  {notification.entityName}
                </span>
              ) : null}
            </span>
          </div>

          {KNOWN_ACTOR ? (
            <p className="mt-0.5 text-xs text-muted-foreground">
              por {notification.actor}
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 items-start gap-0.5">
          {UNREAD ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Marcar como lida"
              title="Marcar como lida"
              onClick={() => onMarkAsRead(notification.id)}
              className="text-muted-foreground hover:text-foreground"
            >
              <IconCheck aria-hidden="true" />
            </Button>
          ) : null}

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Remover"
            title="Remover"
            onClick={() => onRemove(notification.id)}
            className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          >
            <IconX aria-hidden="true" />
          </Button>
        </div>
      </div>
    </li>
  )
}

export { NotificationRow }
