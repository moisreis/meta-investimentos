/**
 * @summary
 * Renders the Auth Sign Up Toast UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { useSignUpToast } from "../hooks/use-sign-up-toast.hook"
import type { AuthFormStatus } from "../hooks/use-auth-form.hook"

interface SignUpToastProps {
  // Current sign-up form status.
  status: AuthFormStatus

  // Authentication error message, if any.
  errorMessage?: string | null
}

/**
 * @summary
 * Shows a sign-up result toast for success or error outcomes.
 *
 * @remarks
 * Fires a toast once when the status becomes `success` or
 * `error` after the submit runs. Uses **AuthSignUpToast**
 * callbacks with human-readable messages.
 *
 * @param props - Props of the sign-up toast.
 *
 * @returns Toast trigger, no output.
 *
 * @example
 * <AuthSignUpToast status={status} errorMessage={error} />
 */
function AuthSignUpToast({
  status,
  errorMessage,
}: SignUpToastProps) {
  useSignUpToast({ status, errorMessage })

  return null
}

export { AuthSignUpToast }
