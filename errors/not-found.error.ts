/**
 * @summary
 * Describes Not Found.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { DomainError } from "@errors/domain.error"

/**
 * @summary
 * Represents an error thrown when a requested domain entity or
 * resource cannot be found.
 *
 * @remarks
 * Extends **DomainError** to maintain domain error hierarchy.
 * Explicitly sets the `name` property to **NotFoundError** to
 * allow accurate error identification.
 *
 * @param message - Detailed text describing the missing
 *                  resource context.
 *
 * @example
 * throw new NotFoundError("User not found.");
 */
export class NotFoundError extends DomainError {
  constructor(message: string) {
    super(message)
    this.name = "NotFoundError"
  }
}
