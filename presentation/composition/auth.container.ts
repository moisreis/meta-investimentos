/**
 * @summary
 * Describes Auth.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { authClient } from "@/clients/auth.client"
import type { AuthSignInValues } from "@/presentation/routes/(auth)/types/auth-sign-in.types"
import type { AuthSignUpValues } from "@/presentation/routes/(auth)/types/auth-sign-up.types"

interface AuthResponse {
  error?: { code?: string; message?: string } | null
}

export interface AuthOperations {
  signIn: (values: AuthSignInValues) => Promise<AuthResponse>
  signUp: (values: AuthSignUpValues) => Promise<AuthResponse>
  signOut: () => Promise<AuthResponse>
}

/**
 * @summary
 * Exposes the browser authentication client to the presentation
 * layer.
 *
 * @remarks
 * This is the only place outside `clients/` allowed to name the
 * **Better-Auth** client. The sign-in and sign-up hooks ask this
 * container for the operation they need, so a route module never
 * depends on the shape of the auth library and swapping the
 * provider stays a single-file change.
 *
 * @returns The authentication operations.
 *
 * @example
 * const { signIn } = AuthContainer();
 */
function AuthContainer(): AuthOperations {
  return {
    signIn: (values) => authClient.signIn.email(values),
    signUp: (values) =>
      authClient.signUp.email(
        values as Parameters<typeof authClient.signUp.email>[0]
      ),
    signOut: () => authClient.signOut(),
  }
}

export { AuthContainer }
