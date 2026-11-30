/**
 * @summary
 * Describes Concurrency.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { DomainError } from "@errors/domain.error"

/**
 * @summary
 * Represents an error thrown when a concurrency conflict occurs
 * in the domain.
 *
 * @remarks
 * Extends **DomainError** to preserve the domain error
 * hierarchy. Explicitly assigns the class name to the name
 * property for accurate stack trace identification.
 *
 * @param message - Detailed error message describing the
 *                  concurrency failure context.
 *
 * @example
 * throw new ConcurrencyError("Version mismatch.");
 */
export class ConcurrencyError extends DomainError {
  constructor(message: string) {
    super(message)
    this.name = "ConcurrencyError"
  }
}
