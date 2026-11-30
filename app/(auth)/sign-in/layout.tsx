/**
 * @summary
 * Renders the Layout UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { AuthShell } from "@/presentation/routes/(auth)/layout/shell"
import { SIGN_IN } from "@/presentation/routes/(auth)/settings/labels.settings"

/**
 * @summary
 * Renders the sign-in route layout.
 *
 * @remarks
 * The layout passes the sign-in description to **AuthShell**.
 * The authentication pages render inside the card frame.
 *
 * @param props - Props of the sign-in layout.
 *
 * @returns The sign-in layout.
 *
 * @example
 * <SignInRouteLayout>
 *   <SignInPage />
 * </SignInRouteLayout>
 */
export default function SignInRouteLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <AuthShell
      description={SIGN_IN.SIGN_IN_DESCRIPTION}
      title={SIGN_IN.SIGN_IN_TITLE}
    >
      {children}
    </AuthShell>
  )
}
