/**
 * @summary
 * Renders the Shared User Avatar UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/presentation/ui/avatar"
import type { JSX } from "react"
import { cn } from "cn"

export interface SharedUserAvatarProps {
  // First name of the user.
  firstName: string

  // Last name of the user.
  lastName: string

  // Optional avatar image URL.
  image?: string | null

  // Extra classes applied to the root element.
  className?: string
}

/**
 * @summary
 * Renders a small avatar followed by the user's full name.
 *
 * @remarks
 * Shows the avatar image when available; otherwise initials.
 * Forces a fixed size-5 (20px) avatar with inline dimensions.
 * The name is set in quiet ink at the small size, because a name
 * is a byline and never the subject of the screen that carries
 * it.
 *
 * @param props - Props of the component.
 *
 * @returns Initials avatar with the full name.
 *
 * @example
 * <SharedUserAvatar firstName="Maria" lastName="Silva" />
 */
export function SharedUserAvatar({
  firstName,
  lastName,
  image,
  className,
}: SharedUserAvatarProps): JSX.Element {
  const FULL_NAME = `${firstName} ${lastName}`.trim()
  const INITIALS =
    `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Avatar
        size="sm"
        className="shrink-0"
        style={{ width: "1.25rem", height: "1.25rem" }}
      >
        {image ? (
          <AvatarImage src={image} alt={FULL_NAME} />
        ) : (
          <AvatarFallback>{INITIALS || "?"}</AvatarFallback>
        )}
      </Avatar>
      <span className="text-sm font-normal text-muted-foreground">
        {FULL_NAME || "-"}
      </span>
    </div>
  )
}
