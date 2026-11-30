/**
 * @summary
 * Renders the Page UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Metadata } from "next"
import { SignInPage } from "@/presentation/routes/(auth)/pages/sign-in"

// Stores page metadata for **Next.js**.
// Configures title for the sign-in route.
export const metadata: Metadata = {
  title: "Entrar",
}

/**
 * @summary
 * Renders the sign-in route page.
 *
 * @remarks
 * The page delegates its content to **SignInPage**. The
 * authentication layout provides the page frame.
 *
 * @returns The sign-in content.
 *
 * @example
 * <SignInRoutePage />
 */
export default function SignInRoutePage() {
  return <SignInPage />
}
