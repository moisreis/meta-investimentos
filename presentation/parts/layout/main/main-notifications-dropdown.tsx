/**
 * @summary
 * Renders the Main Notifications Dropdown UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { IconBell } from "@tabler/icons-react"

import { Button } from "@/presentation/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/presentation/ui/popover"

import { useNotifications } from "./main-notifications-context"
import { NotificationRow } from "./main-notifications-row"

/**
 * @summary
 * Renders the header bell and the register of notifications it
 * opens.
 *
 * @remarks
 * The panel reads as a register rather than a stack of cards: a
 * quiet secondary band heads it, a hairline closes it, a time
 * gutter runs down the left in tabular figures, and further
 * hairlines separate the entries. An entry still waiting on the
 * user is struck in ink and one already read sinks to the muted
 * tone, so the eye lands on what is new before it reads a word.
 *
 * There is no colour for "new" in this palette, so unread is
 * carried by weight instead of a tint — the blue the bell used
 * to wear belongs to no token in the system. The count chip
 * answers the bell alone, which keeps the number in one place,
 * while the band holds the title and the single clear control
 * where the old duplicate in the footer used to be.
 *
 * The clear control stays on the ghost variant, but it carries a
 * foreground wash on hover: `muted`, `secondary` and `accent`
 * all resolve to one value in both themes, so the ghost hover
 * would otherwise be the band's own colour and the button would
 * appear not to react at all.
 *
 * The bell used to be toggled by hand through
 * `document.getElementById`, which left the panel with no escape
 * key, no outside click and no expanded state for a screen
 * reader. The popover primitive supplies all three, and lets a
 * row acknowledge or drop itself without closing the panel on
 * top of the next one.
 */
function NotificationsDropdown() {
  const {
    notifications,
    removeNotification,
    markAsRead,
    clearAll,
    unreadCount,
  } = useNotifications()

  const BELL_LABEL =
    unreadCount > 0
      ? `Notificações, ${unreadCount} ${
          unreadCount === 1 ? "não lida" : "não lidas"
        }`
      : "Notificações"

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={BELL_LABEL}
            className="relative"
          />
        }
      >
        <IconBell aria-hidden="true" />

        {unreadCount > 0 ? (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center bg-primary text-[11px] leading-none font-medium text-primary-foreground"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        ) : null}
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-80 gap-0 overflow-hidden p-0 motion-reduce:animate-none!"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border bg-secondary px-3 py-2">
          <PopoverTitle className="font-heading text-secondary-foreground">
            Notificações
          </PopoverTitle>

          <PopoverDescription className="sr-only">
            Movimentações registradas nesta sessão.
          </PopoverDescription>

          {notifications.length > 0 ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearAll}
              className="text-secondary-foreground hover:bg-secondary-foreground/10 dark:hover:bg-secondary-foreground/10"
            >
              Limpar todas
            </Button>
          ) : null}
        </div>

        {notifications.length === 0 ? (
          <div className="py-6 pr-4 pl-3">
            <p className="text-sm text-foreground">
              Nenhuma notificação
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              As ações concluídas nesta sessão aparecem aqui.
            </p>
          </div>
        ) : (
          <ul className="max-h-96 overflow-y-auto">
            {notifications.map((notification) => (
              <NotificationRow
                key={notification.id}
                notification={notification}
                onMarkAsRead={markAsRead}
                onRemove={removeNotification}
              />
            ))}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  )
}

export { NotificationsDropdown }
