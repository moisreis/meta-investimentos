/**
 * @summary
 * Renders the Layout UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { AuthShell } from "@/presentation/routes/(auth)/layout/shell"
import { SIGN_UP } from "@/presentation/routes/(auth)/settings/labels.settings"

/**
 * @summary
 * Renders the sign-up route layout.
 *
 * @remarks
 * The layout passes the sign-up description to **AuthShell**.
 * The authentication pages render inside the card frame.
 *
 * @param props - Props of the sign-up layout.
 *
 * @returns The sign-up layout.
 *
 * @example
 * <SignUpRouteLayout>
 *   <SignUpPage />
 * </SignUpRouteLayout>
 */
export default function SignUpRouteLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <AuthShell
      description={SIGN_UP.SIGN_UP_DESCRIPTION}
      title={SIGN_UP.SIGN_UP_TITLE}
    >
      {children}
    </AuthShell>
  )
}
