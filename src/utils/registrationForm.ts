import { AUTH_ROUTES } from "../config/routes.js";
import { FormValidator } from "./FormValidator.js";

export const REGISTRATION_FORM_ID = "registrationForm";

export const REGISTRATION_UI = {
  loginPath: AUTH_ROUTES.login,
  redirectDelayMs: 2000,
  success: "Registration successful! Redirecting to login...",
  duplicateEmail: "User already exists with this email.",
  googleSuccess: "Registered with Google (demo). Redirecting to login...",
} as const;

export const TERMS_FIELD_ID = "acceptTerms";

export type RegistrationFieldId = "fullname" | "email" | "password" | "confirmPassword";

export type RegistrationFormValues = Record<RegistrationFieldId, string>;

type RegistrationFieldRule = {
  id: RegistrationFieldId;
  label: string;
  required: boolean;
  validator?: (value: string) => boolean;
  errorMessage?: string;
};

export const REGISTRATION_FIELDS: readonly RegistrationFieldRule[] = [
  {
    id: "fullname",
    label: "Full Name",
    required: true,
    validator: FormValidator.validateFullname,
    errorMessage: "Name must be at least 3 characters.",
  },
  {
    id: "email",
    label: "Email",
    required: true,
    validator: FormValidator.validateEmail,
    errorMessage: "Please enter a valid email.",
  },
  {
    id: "password",
    label: "Password",
    required: true,
    validator: FormValidator.validatePassword,
    errorMessage: "Password must be at least 8 characters.",
  },
  {
    id: "confirmPassword",
    label: "Confirm Password",
    required: true,
  },
];

export type RegistrationCollectResult =
  | { ok: true; values: RegistrationFormValues }
  | { ok: false; error: string };

export function collectRegistrationValues(
  getInput: (id: string) => HTMLInputElement | null
): RegistrationCollectResult {
  const values = {} as RegistrationFormValues;
  for (const field of REGISTRATION_FIELDS) {
    const input = getInput(field.id);
    if (!input && field.required) {
      return { ok: false, error: `Unable to find ${field.label} field.` };
    }
    values[field.id] = input?.value ?? "";
  }
  return { ok: true, values };
}

export type RegistrationValidationContext = {
  termsRequired: boolean;
  termsAccepted: boolean;
};

export function validateRegistration(
  values: RegistrationFormValues,
  ctx: RegistrationValidationContext
): string | null {
  for (const field of REGISTRATION_FIELDS) {
    const value = values[field.id].trim();
    if (field.required && !value) {
      return `${field.label} is required.`;
    }
    if (field.validator && !field.validator(value)) {
      return field.errorMessage ?? `${field.label} is invalid.`;
    }
  }

  if (values.password !== values.confirmPassword) {
    return "Passwords do not match.";
  }

  if (ctx.termsRequired && !ctx.termsAccepted) {
    return "You must accept the terms and conditions.";
  }

  return null;
}
