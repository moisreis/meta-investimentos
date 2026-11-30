/**
 * @summary
 * Renders the Auth Sign In Toast UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { useSignInToast } from "@/presentation/routes/(auth)/hooks/use-sign-in-toast.hook"
import type { AuthFormStatus } from "../hooks/use-auth-form.hook"

interface SignInToastProps {
  // Current sign-in form status.
  status: AuthFormStatus

  // Authentication error message, if any.
  errorMessage?: string | null
}

/**
 * @summary
 * Shows a sign-in result toast for success or error outcomes.
 *
 * @remarks
 * Fires a toast once when the status becomes `success` or
 * `error` after the submit runs. Uses **AuthSignInToast**
 * callbacks with human-readable messages.
 *
 * @param props - Props of the sign-in toast.
 *
 * @returns Toast trigger, no output.
 *
 * @example
 * <AuthSignInToast status={status} errorMessage={error} />
 */
function AuthSignInToast({
  status,
  errorMessage,
}: SignInToastProps) {
  useSignInToast({ status, errorMessage })

  return null
}

export { AuthSignInToast }
