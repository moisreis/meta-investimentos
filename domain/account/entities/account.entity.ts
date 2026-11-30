/**
 * @summary
 * Defines the Account domain entity.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { EntityId } from "@/value-objects"
import { ValidationError } from "@/errors"

interface AccountProps {
  providerId: string
  accountId: string
  userId: EntityId
  accessToken?: string | null
  refreshToken?: string | null
  idToken?: string | null
  accessTokenExpiresAt?: Date | null
  refreshTokenExpiresAt?: Date | null
  scope?: string | null
  password?: string | null
  createdAt?: Date
  updatedAt?: Date
  issuer?: string
}

/**
 * @summary
 * Represents an authentication account linked to a user.
 *
 * @remarks
 * Must have issuer, providerId, accountId, userId. Instances are
 * immutable after creation.
 */
export class Account {
  private readonly _id?: EntityId
  private readonly props: Required<AccountProps>

  // ---------------------------------
  // PROPERTIES
  // ---------------------------------

  /**
   * @summary
   * Returns the unique identifier of the account.
   *
   * @remarks
   * Undefined if not yet persisted.
   *
   * @returns EntityId or undefined.
   */
  get id(): EntityId | undefined {
    return this._id
  }

  /**
   * @summary
   * Returns the issuer of the account.
   *
   * @remarks
   * **OAuth** provider name.
   *
   * @returns Issuer string.
   */
  get issuer(): string {
    return this.props.issuer ?? "better-auth"
  }

  /**
   * @summary
   * Returns the provider ID of the account.
   *
   * @remarks
   * Provider-specific identifier.
   *
   * @returns Provider ID string.
   */
  get providerId(): string {
    return this.props.providerId
  }

  /**
   * @summary
   * Returns the account ID provided by the issuer.
   *
   * @remarks
   * Unique ID from the **OAuth** provider.
   *
   * @returns Account ID string.
   */
  get accountId(): string {
    return this.props.accountId
  }

  /**
   * @summary
   * Returns the ID of the user the account belongs to.
   *
   * @remarks
   * Valid EntityId.
   *
   * @returns EntityId.
   */
  get userId(): EntityId {
    return this.props.userId
  }

  /**
   * @summary
   * Returns the access token of the account.
   *
   * @remarks
   * Nullable string.
   *
   * @returns Access token or null.
   */
  get accessToken(): string | null {
    return this.props.accessToken
  }

  /**
   * @summary
   * Returns the refresh token of the account.
   *
   * @remarks
   * Nullable string.
   *
   * @returns Refresh token or null.
   */
  get refreshToken(): string | null {
    return this.props.refreshToken
  }

  /**
   * @summary
   * Returns the ID token of the account.
   *
   * @remarks
   * Nullable string (**OIDC**).
   *
   * @returns ID token or null.
   */
  get idToken(): string | null {
    return this.props.idToken
  }

  /**
   * @summary
   * Returns the expiration date of the access token.
   *
   * @remarks
   * Nullable Date.
   *
   * @returns Expiration Date or null.
   */
  get accessTokenExpiresAt(): Date | null {
    return this.props.accessTokenExpiresAt
      ? new Date(this.props.accessTokenExpiresAt)
      : null
  }

  /**
   * @summary
   * Returns the expiration date of the refresh token.
   *
   * @remarks
   * Nullable Date.
   *
   * @returns Expiration Date or null.
   */
  get refreshTokenExpiresAt(): Date | null {
    return this.props.refreshTokenExpiresAt
      ? new Date(this.props.refreshTokenExpiresAt)
      : null
  }

  /**
   * @summary
   * Returns the scope granted to the account.
   *
   * @remarks
   * Nullable string.
   *
   * @returns Scope string or null.
   */
  get scope(): string | null {
    return this.props.scope
  }

  /**
   * @summary
   * Returns the password hash of the account.
   *
   * @remarks
   * Nullable string (for credentials auth).
   *
   * @returns Password hash or null.
   */
  get password(): string | null {
    return this.props.password
  }

  /**
   * @summary
   * Returns the creation timestamp of the account.
   *
   * @remarks
   * Defaults to current time.
   *
   * @returns Creation Date.
   */
  get createdAt(): Date {
    return new Date(this.props.createdAt)
  }

  /**
   * @summary
   * Returns the last update timestamp of the account.
   *
   * @remarks
   * Defaults to current time.
   *
   * @returns Last update Date.
   */
  get updatedAt(): Date {
    return new Date(this.props.updatedAt)
  }

  // ---------------------------------
  // CONSTRUCTION
  // ---------------------------------

  /**
   * @summary
   * Creates an Account instance.
   *
   * @remarks
   * Private constructor enforces factory method usage.
   *
   * @param props - Required account properties.
   * @param id - Optional unique identifier string.
   */
  private constructor(
    props: Required<AccountProps>,
    id?: string
  ) {
    this._id = id ? EntityId.create(id) : undefined
    this.props = Object.freeze({
      ...props,
      accessTokenExpiresAt: props.accessTokenExpiresAt
        ? new Date(props.accessTokenExpiresAt)
        : null,
      refreshTokenExpiresAt: props.refreshTokenExpiresAt
        ? new Date(props.refreshTokenExpiresAt)
        : null,
      createdAt: new Date(props.createdAt),
      updatedAt: new Date(props.updatedAt),
    })
  }

  // ---------------------------------
  // FACTORY
  // ---------------------------------

  /**
   * @summary
   * Creates a valid Account from the provided properties.
   *
   * @remarks
   * Validates issuer, providerId, accountId, userId. Defaults for
   * optional fields.
   *
   * @param props - Properties required to create the account.
   * @param id - Optional unique identifier.
   *
   * @returns Valid Account instance.
   *
   * @example
   * const ACCOUNT = Account.create({
   *   issuer: "github",
   *   providerId: "github",
   *   accountId: "octocat",
   *   userId: EntityId.create(
   *     "ba57ad33-3d94-4a4a-9a6f-b3f916f7b4a2"
   *   ),
   * });
   */
  public static create(
    props: AccountProps,
    id?: string
  ): Account {
    if (!props.providerId || props.providerId.trim() === "") {
      throw new ValidationError(
        "`Account` must have a provider id."
      )
    }
    if (!props.accountId || props.accountId.trim() === "") {
      throw new ValidationError(
        "`Account` must have an account id."
      )
    }
    if (!props.userId || props.userId.trim() === "") {
      throw new ValidationError("`Account` must have a user id.")
    }

    const NOW = new Date()

    const NORMALIZED_PROPS: Required<AccountProps> = {
      ...props,
      issuer: props.issuer ?? "better-auth",
      accessToken: props.accessToken ?? null,
      refreshToken: props.refreshToken ?? null,
      idToken: props.idToken ?? null,
      accessTokenExpiresAt: props.accessTokenExpiresAt ?? null,
      refreshTokenExpiresAt: props.refreshTokenExpiresAt ?? null,
      scope: props.scope ?? null,
      password: props.password ?? null,
      createdAt: props.createdAt ?? NOW,
      updatedAt: props.updatedAt ?? NOW,
    }

    return new Account(NORMALIZED_PROPS, id)
  }

  // ---------------------------------
  // COMPARISON
  // ---------------------------------

  /**
   * @summary
   * Compares this Account with another for equality.
   *
   * @remarks
   * Based on referential equality and unique ID.
   *
   * @param object - The Account to compare against.
   *
   * @returns True when both IDs match.
   *
   * @example
   * const A = Account.create(PROPS, ID);
   * const B = Account.create(PROPS, ID);
   * A.equals(B); // true
   */
  public equals(object?: Account | null): boolean {
    if (object == null || object === undefined) {
      return false
    }
    if (this === object) {
      return true
    }
    if (!this._id || !object._id) {
      return false
    }

    return this._id === object._id
  }
}
