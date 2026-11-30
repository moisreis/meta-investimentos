/**
 * @summary
 * Describes CVM Source.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { DomainError } from "./domain.error"

/**
 * @summary
 * Signals an unrecoverable failure when reading the **CVM** data
 * source.
 *
 * @remarks
 * Extends **DomainError** and sets the name to
 * **CvmSourceError**. Wraps transport, **HTTP**, and parse
 * failures that are not the caller's fault.
 *
 * @param message - Text describing the source failure.
 *
 * @example
 * throw new CvmSourceError("Missing quota column.");
 */
export class CvmSourceError extends DomainError {
  constructor(message: string) {
    super(message)
    this.name = "CvmSourceError"
  }
}
