import { AUTH_ROUTES } from "../config/routes.js";
import { FormValidator } from "./FormValidator.js";

export const LOGIN_FORM_ID = "loginForm";
export const LOGIN_FIELD_IDS = {
  email: "email",
  password: "password",
  remember: "remember",
} as const;

export function validateLoginCredentials(email: string, password: string): string | null {
  if (!FormValidator.validateEmail(email)) {
    return "Please enter a valid email address.";
  }
  if (!password) {
    return "Please enter your password.";
  }
  if (!FormValidator.validatePassword(password)) {
    return "Password must be at least 8 characters.";
  }
  return null;
}

export function readRememberedUserEmail(): string | null {
  return localStorage.getItem(AUTH_ROUTES.rememberedUserKey);
}

export function writeRememberedUserEmail(email: string | null): void {
  if (email) {
    localStorage.setItem(AUTH_ROUTES.rememberedUserKey, email);
  } else {
    localStorage.removeItem(AUTH_ROUTES.rememberedUserKey);
  }
}
