/**
 * @summary
 * Defines the User domain entity.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { EntityId, type CPF } from "@/value-objects"
import { ValidationError } from "@/errors"
import type { UserRole } from "@/lib/auth/user-role"

// Matches a valid email format for user validation.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export interface UserProps {
  name: string
  email: string
  firstName: string
  lastName: string
  cpf: CPF
  role?: UserRole
  emailVerified?: boolean
  image?: string | null
  createdAt?: Date
  updatedAt?: Date
}

/**
 * @summary
 * Represents an application user.
 *
 * @remarks
 * Must have name, valid email, first/last name, **CPF**.
 * Instances are immutable after creation.
 */
export class User {
  private readonly _id?: EntityId
  private readonly props: Required<UserProps>

  // ---------------------------------
  // PROPERTIES
  // ---------------------------------

  /**
   * @summary
   * Returns the unique identifier of the user.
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
   * Returns the full name of the user.
   *
   * @remarks
   * The complete display name.
   *
   * @returns Full name string.
   */
  get name(): string {
    return this.props.name
  }

  /**
   * @summary
   * Returns the email of the user.
   *
   * @remarks
   * Validated email address.
   *
   * @returns Email string.
   */
  get email(): string {
    return this.props.email
  }

  /**
   * @summary
   * Returns the first name of the user.
   *
   * @remarks
   * The given name.
   *
   * @returns First name string.
   */
  get firstName(): string {
    return this.props.firstName
  }

  /**
   * @summary
   * Returns the last name of the user.
   *
   * @remarks
   * The family name.
   *
   * @returns Last name string.
   */
  get lastName(): string {
    return this.props.lastName
  }

  /**
   * @summary
   * Returns the **CPF** of the user.
   *
   * @remarks
   * Validated **CPF** value object.
   *
   * @returns **CPF** value object.
   */
  get cpf(): CPF {
    return this.props.cpf
  }

  /**
   * @summary
   * Returns a masked representation of the user's **CPF**.
   *
   * @remarks
   * Shows first 3 and last 2 digits only.
   *
   * @returns Masked **CPF** string.
   */
  get maskedCpf(): string {
    const VALUE = this.props.cpf.value
    return `${VALUE.slice(0, 3)}.***.***-${VALUE.slice(-2)}`
  }

  /**
   * @summary
   * Returns the role of the user.
   *
   * @remarks
   * Either USER or MANAGER.
   *
   * @returns UserRole value.
   */
  get role(): UserRole {
    return this.props.role
  }

  /**
   * @summary
   * Returns whether the user's email was verified.
   *
   * @remarks
   * Boolean flag, defaults to false.
   *
   * @returns True if email verified.
   */
  get emailVerified(): boolean {
    return this.props.emailVerified
  }

  /**
   * @summary
   * Returns the profile image URL of the user.
   *
   * @remarks
   * Nullable string URL.
   *
   * @returns Image URL or null.
   */
  get image(): string | null {
    return this.props.image
  }

  /**
   * @summary
   * Returns the creation timestamp of the user.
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
   * Returns the last update timestamp of the user.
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
   * Creates a User instance.
   *
   * @remarks
   * Private constructor enforces factory method usage.
   *
   * @param props - Required user properties.
   * @param id - Optional unique identifier string.
   */
  private constructor(props: Required<UserProps>, id?: string) {
    this._id = id ? EntityId.create(id) : undefined
    this.props = Object.freeze({
      ...props,
      createdAt: new Date(props.createdAt),
      updatedAt: new Date(props.updatedAt),
    })
  }

  // ---------------------------------
  // FACTORY
  // ---------------------------------

  /**
   * @summary
   * Creates a valid User from the provided properties.
   *
   * @remarks
   * Validates name, email, firstName, lastName, **CPF**, role.
   * Defaults applied for optional fields.
   *
   * @param props - Properties required to create the user.
   * @param id - Optional unique identifier.
   *
   * @returns Valid User instance.
   *
   * @example
   * const USER = User.create({
   *   name: "José da Silva",
   *   email: "jose@example.com",
   *   firstName: "José",
   *   lastName: "da Silva",
   *   cpf: CPF.create("24301457030"),
   * });
   */
  public static create(props: UserProps, id?: string): User {
    if (!props.name || props.name.trim() === "") {
      throw new ValidationError("`User` must have a name.")
    }
    if (!props.email || !EMAIL_PATTERN.test(props.email)) {
      throw new ValidationError(
        "`User` must have a valid email."
      )
    }
    if (!props.firstName || props.firstName.trim() === "") {
      throw new ValidationError("`User` must have a first name.")
    }
    if (!props.lastName || props.lastName.trim() === "") {
      throw new ValidationError("`User` must have a last name.")
    }
    if (!props.cpf) {
      throw new ValidationError("`User` must have a valid cpf.")
    }
    if (
      props.role !== undefined &&
      props.role !== "USER" &&
      props.role !== "MANAGER"
    ) {
      throw new ValidationError("`User` must have a valid role.")
    }

    const NOW = new Date()

    const NORMALIZED_PROPS: Required<UserProps> = {
      ...props,
      role: props.role ?? "USER",
      emailVerified: props.emailVerified ?? false,
      image: props.image ?? null,
      createdAt: props.createdAt ?? NOW,
      updatedAt: props.updatedAt ?? NOW,
    }

    return new User(NORMALIZED_PROPS, id)
  }

  // ---------------------------------
  // MUTATIONS
  // ---------------------------------

  /**
   * @summary
   * Updates the profile fields of this user.
   *
   * @remarks
   * Only provided fields are replaced; updatedAt refreshed.
   *
   * @param props - Profile fields to update.
   * @param now - Update timestamp (optional, defaults to now).
   *
   * @returns Updated User instance.
   *
   * @example
   * const UPDATED = user.updateProfile({
   *   name: "José Silva",
   *   image: "https://example.com/avatar.jpg",
   * });
   */
  public updateProfile(
    props: {
      name?: string
      firstName?: string
      lastName?: string
      image?: string | null
    },
    now?: Date
  ): User {
    const name = props.name ?? this.props.name
    const firstName = props.firstName ?? this.props.firstName
    const lastName = props.lastName ?? this.props.lastName
    const image =
      props.image === undefined ? this.props.image : props.image

    if (name.trim() === "") {
      throw new ValidationError("`User` must have a name.")
    }
    if (firstName.trim() === "") {
      throw new ValidationError("`User` must have a first name.")
    }
    if (lastName.trim() === "") {
      throw new ValidationError("`User` must have a last name.")
    }

    const NOW = now ?? new Date()

    return new User(
      {
        ...this.props,
        name,
        firstName,
        lastName,
        image,
        updatedAt: NOW,
      },
      this._id
    )
  }

  // ---------------------------------
  // COMPARISON
  // ---------------------------------

  /**
   * @summary
   * Compares this User with another for equality.
   *
   * @remarks
   * Based on referential equality and unique ID.
   *
   * @param object - The User to compare against.
   *
   * @returns True when both IDs match.
   *
   * @example
   * const A = User.create(PROPS, ID);
   * const B = User.create(PROPS, ID);
   * A.equals(B); // true
   */
  public equals(object?: User | null): boolean {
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
