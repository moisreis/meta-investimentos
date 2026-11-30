/**
 * @summary
 * Renders the pass-through layout for the `(auth)` route group.
 *
 * @remarks
 * The layout renders the children without a shared frame. Each
 * auth route provides its own authentication layout.
 *
 * @param props - Props of the authentication group layout.
 *
 * @returns The children as provided.
 *
 * @example
 * <AuthRouteLayout>
 *   <SignInPage />
 * </AuthRouteLayout>
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export default function AuthRouteLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
