/**
 * @summary
 * Renders the Page UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Metadata } from "next"
import { SignUpPage } from "@/presentation/routes/(auth)/pages/sign-up"

// Stores page metadata for **Next.js**.
// Configures title for the sign-up route.
export const metadata: Metadata = {
  title: "Criar Conta",
}

/**
 * @summary
 * Renders the sign-up route page.
 *
 * @remarks
 * The page delegates its content to **SignUpPage**. The
 * authentication layout provides the page frame.
 *
 * @returns The sign-up content.
 *
 * @example
 * <SignUpRoutePage />
 */
export default function SignUpRoutePage() {
  return <SignUpPage />
}
