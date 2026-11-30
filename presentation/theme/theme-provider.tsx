/**
 * @summary
 * Renders the Theme Provider UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { ThemeHotkey } from "./theme-hotkey"

/**
 * @summary
 * Provides theme state and theme keyboard controls.
 *
 * @remarks
 * The provider uses **NextThemesProvider** for theme state. It
 * also renders **ThemeHotkey** for keyboard theme changes.
 *
 * @param props - Props accepted by **NextThemesProvider**.
 *
 * @returns The configured theme provider.
 *
 * @example
 * <ThemeProvider>{children}</ThemeProvider>
 */
function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  const SCRIPT_PROPS =
    typeof window === "undefined"
      ? undefined
      : { type: "application/json" as const }

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      scriptProps={SCRIPT_PROPS}
      {...props}
    >
      <ThemeHotkey />
      {children}
    </NextThemesProvider>
  )
}

export { ThemeProvider }
