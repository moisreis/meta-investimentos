/**
 * @summary
 * Renders the Sign Up UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { SignUpForm } from "../forms/sign-up"

/**
 * @summary
 * Renders the sign-up page content.
 *
 * @remarks
 * The page presents the sign-up form and a sign-in link. It acts
 * as the entry point to the registration flow.
 *
 * @returns The sign-up content.
 *
 * @example
 * <SignUpPage />
 */
function SignUpPage() {
  return <SignUpForm />
}

export { SignUpPage }
