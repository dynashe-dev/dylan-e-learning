import type { UserRole, User } from "../interfaces.js";

/**
 * Centralized application route names and configuration.
 * Use object keys for route identifiers and values for actual paths or filenames.
 * Extensible for future transition to SPA/router or localization.
 */
export const ROUTES = {
  auth: {
    login: "login.html",
    rememberedUserKey: "rememberedUser",
  },
  admin: {
    dashboard: "admin.html",
    // e.g. add: users: "admin-users.html"
  },
  student: {
    dashboard: "student.html",
    // e.g. add: courses: "student-courses.html"
  },
  instructor: {
    dashboard: "instructor.html",
  },
  error: {
    notFound: "404.html",
    forbidden: "403.html",
  },
  // Add more app-wide routes here as needed (e.g., landing, help, profile, settings...)
} as const;

// Convenient shortcuts for auth-related routes
export const AUTH_ROUTES = ROUTES.auth;

type RouteSection = keyof typeof ROUTES;

/**
 * Simple mapping of user roles to their home page paths
 */
export const ROLE_HOME: Record<UserRole, string> = {
  admin: ROUTES.admin.dashboard,
  instructor: ROUTES.instructor.dashboard,
  student: ROUTES.student.dashboard,
};

/**
 * Returns a canonical home path for a role, with fallback and extensibility for custom logic.
 * E.g. Supports advanced policies, onboarding, or dynamic landing pages.
 */
export function getHomePathForRole(
  role: string,
  fallback: string = ROUTES.student.dashboard
): string {
  return ROLE_HOME[role as UserRole] || fallback;
}

/**
 * Abstracted navigation utility.
 * Handles client-side or server-side navigation and can be refactored for SPA/router support.
 */
export function navigateToHomeByRole(
  user: Pick<User, "role">,
  opts?: { fallbackPath?: string; queryParams?: Record<string, string | number | boolean> }
): void {
  let targetPath = getHomePathForRole(
    user.role,
    opts?.fallbackPath || ROUTES.student.dashboard
  );

  // Optional: support for query parameters
  if (opts?.queryParams) {
    const search = new URLSearchParams(
      Object.entries(opts.queryParams).reduce<Record<string, string>>((acc, [k, v]) => {
        acc[k] = String(v);
        return acc;
      }, {})
    ).toString();
    if (search) targetPath += "?" + search;
  }

  // For SPA migration, intercept here:
  window.location.href = targetPath;
}


// For backward compatibility, keep ROLE_HOME_PATHS as an alias
export const ROLE_HOME_PATHS: Record<UserRole, string> = ROLE_HOME;