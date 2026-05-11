/**
 * Canonical user and role types.
 * Consider extending User for roles/attributes as the system grows.
 */

// UserRole type definition (fixes lint error and enables type usage)
export type UserRole = "admin" | "student";

/**
 * User interface (exported for consistency with repositories and usage across app).
 */
export interface User {
  id: string;
  fullname: string;
  email: string;
  password: string;
  role: UserRole;
  avatar?: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown; // For scalability
}

/**
 * Extensible legacy student type.
 * Retain for migration/compatibility (pre-GlobalStore migration).
 * Can be expanded as needed if more legacy fields arise.
 */
export interface LegacyStudent {
  fullname: string;
  email: string;
  password: string;
  confirmPassword: string;
  [key: string]: unknown; // Allow for future/extensible properties
}

/**
 * Base user shape (for future: instructors, admins, etc.).
 * Inherit and specialize as needed for various application domains.
 */
export interface BaseUser {
  id: string;
  fullname: string;
  email: string;
  role: UserRole;
  avatar?: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown; // For scalability
}

/**
 * Utility: Type for new user input (registration), omits auto fields.
 * Can further specialize for different registration forms.
 */
export type NewUserInput = Omit<BaseUser, "id" | "createdAt" | "updatedAt" | "role"> & {
  password: string;
  confirmPassword?: string; // Optional to support step-wise flows
};