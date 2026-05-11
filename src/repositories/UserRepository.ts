import type { User, UserRole } from "../interfaces.js";

const USERS_KEY = "users";
const LEGACY_STUDENTS_KEY = "Students";
const CURRENT_USER_KEY = "currentUser";
const LEGACY_CURRENT_USER_KEY = "CurrentUser";

/**
 * UserRepository handles user storage, migration, and role inference.
 */
export class UserRepository {
  /**
   * Retrieves all users from storage (or migrates from legacy if absent).
   */
  static getUsers(): User[] {
    const usersJSON = localStorage.getItem(USERS_KEY);
    if (usersJSON) {
      try {
        const parsed = JSON.parse(usersJSON);
        if (Array.isArray(parsed)) {
          return parsed.map((u: Partial<User>) => {
            const email = typeof u.email === "string" ? u.email : "";
            const role: UserRole =
              u.role === "admin" || u.role === "instructor" || u.role === "student"
                ? u.role
                : "student";

            return {
              id: typeof u.id === "string" && u.id.length > 0
                  ? u.id
                  : Math.random().toString(36).substring(2, 11),
              fullname: typeof u.fullname === "string" ? u.fullname : "",
              email,
              password: typeof u.password === "string" ? u.password : "",
              role,
              ...(typeof u.avatar === "string" ? { avatar: u.avatar } : {}),
            };
          });
        }
      } catch {
        // Continue to legacy fallback.
      }
    }

    // Migrate from legacy Students, if available.
    const legacyJSON = localStorage.getItem(LEGACY_STUDENTS_KEY);
    if (!legacyJSON) return [];

    try {
      const parsedLegacy = JSON.parse(legacyJSON);
      if (!Array.isArray(parsedLegacy)) return [];

      const migrated: User[] = parsedLegacy.map((rec: Record<string, unknown>) => {
        const email = typeof rec.email === "string" ? rec.email : "";
        const fullname = typeof rec.fullname === "string" ? rec.fullname : "";
        const password = typeof rec.password === "string" ? rec.password : "";
        const role: UserRole = "student";
        const id =
          typeof rec.id === "string" && rec.id.length > 0
            ? rec.id
            : Math.random().toString(36).substring(2, 11);
        return { id, fullname, email, password, role };
      });

      this.saveUsers(migrated);
      return migrated;
    } catch {
      return [];
    }
  }

  /**
   * Save an array of users to localStorage.
   */
  static saveUsers(users: User[]): void {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  /**
   * Append to legacy Students array for backward compatibility.
   */
  static syncLegacyStudents(user: Pick<User, "fullname" | "email" | "password">): void {
    try {
      const studentsJSON = localStorage.getItem(LEGACY_STUDENTS_KEY);
      const legacyArray = studentsJSON ? JSON.parse(studentsJSON) : [];
      const asArray = Array.isArray(legacyArray) ? legacyArray : [];
      asArray.push({
        fullname: user.fullname,
        email: user.email,
        password: user.password,
        confirmPassword: user.password,
      });
      localStorage.setItem(LEGACY_STUDENTS_KEY, JSON.stringify(asArray));
    } catch {
      // Ignore sync errors.
    }
  }

  /**
   * Set the current user in both current and legacy locations.
   */
  static setCurrentUser(user: User): void {
    const json = JSON.stringify(user);
    localStorage.setItem(CURRENT_USER_KEY, json);
    localStorage.setItem(LEGACY_CURRENT_USER_KEY, json);
  }

  /**
   * Get the currently logged in user (from either key), with role validation.
   */
  static getCurrentUser(): User | null {
    const json =
      localStorage.getItem(CURRENT_USER_KEY) ??
      localStorage.getItem(LEGACY_CURRENT_USER_KEY);
    if (!json) return null;
    try {
      const parsed = JSON.parse(json) as User;
      if (!parsed.role) {
        parsed.role = "student";
      }
      if (!parsed.id) {
        parsed.id = Math.random().toString(36).substring(2, 11);
      }
      return parsed;
    } catch {
      return null;
    }
  }

  /**
   * Clear the current user (from both current and legacy keys).
   */
  static clearCurrentUser(): void {
    localStorage.removeItem(CURRENT_USER_KEY);
    localStorage.removeItem(LEGACY_CURRENT_USER_KEY);
  }
}
