/**
 * @summary
 * Defines the Verification contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Verification } from "@domain/verification/entities/verification.entity"
import type { EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `Verification` entities.
 *
 * @remarks
 * An `IVerification` persists, retrieves, and removes
 * verifications. Supports lookup by id and identifier.
 *
 * @example
 * const VER = await VERIFICATION_REPO.findById(ID);
 */
export interface IVerification {
  /**
   * @summary
   * Retrieves the verification with the provided id.
   *
   * @remarks
   * Returns null when no verification matches.
   *
   * @param id - The unique identifier of the verification.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const VER = await VERIFICATION_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<Verification | null>

  /**
   * @summary
   * Retrieves all verifications tied to the identifier.
   *
   * @remarks
   * Returns an empty array when no verifications match.
   *
   * @param identifier - The identifier of the verifications.
   *
   * @returns The matching entries.
   *
   * @example
   * const VERS = await VERIFICATION_REPO
   *   .findAllByIdentifier(IDENTIFIER);
   */
  findAllByIdentifier(
    identifier: string
  ): Promise<Verification[]>

  /**
   * @summary
   * Retrieves all verifications tied to the identifiers.
   *
   * @remarks
   * Returns an empty array when no verifications match.
   *
   * @param identifiers - The identifiers of the verifications.
   *
   * @returns The matching entries.
   *
   * @example
   * const VERS = await VERIFICATION_REPO
   *   .findAllByIdentifiers(IDENTIFIERS);
   */
  findAllByIdentifiers(
    identifiers: string[]
  ): Promise<Verification[]>

  /**
   * @summary
   * Persists the provided verification.
   *
   * @remarks
   * Inserts a new record when the verification has no id;
   * otherwise updates the existing record.
   *
   * @param verification - The verification to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const VER = await VERIFICATION_REPO.save(NEW_VER);
   */
  save(verification: Verification): Promise<Verification>

  /**
   * @summary
   * Removes the verification with the provided id.
   *
   * @remarks
   * Resolves when the verification is removed.
   *
   * @param id - The unique identifier of the verification.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await VERIFICATION_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>
}
