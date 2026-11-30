/**
 * @summary
 * Renders the Sign In UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { SignInForm } from "../forms/sign-in"

/**
 * @summary
 * Renders the sign-in page content.
 *
 * @remarks
 * The page presents the sign-in form and a sign-up link. It acts
 * as the entry point to the authentication flow.
 *
 * @returns The sign-in content.
 *
 * @example
 * <SignInPage />
 */
function SignInPage() {
  return <SignInForm />
}

export { SignInPage }
