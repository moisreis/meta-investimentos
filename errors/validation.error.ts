/**
 * @summary
 * Describes Validation.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { DomainError } from "@errors/domain.error"

/**
 * @summary
 * Represents an error thrown when domain validation rules or
 * business invariants are violated.
 *
 * @remarks
 * Extends **DomainError** to preserve domain exception
 * hierarchy. Sets the `name` property explicitly to
 * **ValidationError** for accurate error classification.
 *
 * @param message - Detailed text describing the validation
 *                  failure.
 *
 * @example
 * throw new ValidationError("Invalid email address.");
 */
export class ValidationError extends DomainError {
  constructor(message: string) {
    super(message)
    this.name = "ValidationError"
  }
}
