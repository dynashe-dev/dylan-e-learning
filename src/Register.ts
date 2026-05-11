import { authService } from "./services/AuthService.js";
import type { UserRole } from "./interfaces.js";
import { Toast } from "./components/uiComponents.js";
import {
  collectRegistrationValues,
  REGISTRATION_FORM_ID,
  REGISTRATION_UI,
  TERMS_FIELD_ID,
  validateRegistration,
} from "./utils/registrationForm.js";
import { getInputElement } from "./utils/dom.js";

function showError(message: string) {
  Toast.show(message, "error");
}

function showSuccess(message: string) {
  Toast.show(message, "success");
}

function redirectToLogin() {
  window.setTimeout(() => {
    window.location.href = REGISTRATION_UI.loginPath;
  }, REGISTRATION_UI.redirectDelayMs);
}

function handleRegistrationSubmit(event: Event) {
  event.preventDefault();

  const collected = collectRegistrationValues(getInputElement);
  if (!collected.ok) {
    showError(collected.error);
    return;
  }

  const termsCheckbox = getInputElement(TERMS_FIELD_ID);
  const validationError = validateRegistration(collected.values, {
    termsRequired: termsCheckbox !== null,
    termsAccepted: termsCheckbox?.checked ?? false,
  });
  if (validationError) {
    showError(validationError);
    return;
  }

  const { fullname, email, password } = collected.values;
  const roleInput = document.querySelector('input[name="role"]:checked') as HTMLInputElement | null;
  const role = (roleInput?.value as UserRole) || 'student';
  const user = authService.register(fullname, email, password, role);

  if (user) {
    const registrationForm = document.getElementById(REGISTRATION_FORM_ID) as HTMLFormElement | null;
    registrationForm?.reset();
    showSuccess(REGISTRATION_UI.success);
    redirectToLogin();
  } else {
    showError(REGISTRATION_UI.duplicateEmail);
  }
}

function handleGoogleRegister(event: Event) {
  event.preventDefault();
  const randomEmail = `user${Math.floor(Math.random() * 10000)}@gmail.com`;
  const mockPassword = "password123";
  const user = authService.register("Google User", randomEmail, mockPassword);

  if (user) {
    showSuccess(REGISTRATION_UI.googleSuccess);
    redirectToLogin();
  } else {
    showError(REGISTRATION_UI.duplicateEmail);
  }
}

function initRegistrationPage() {
  const form = document.getElementById(REGISTRATION_FORM_ID) as HTMLFormElement | null;
  const btnGoogle = document.getElementById("btnGoogle") as HTMLButtonElement | null;

  if (form) {
    form.addEventListener("submit", handleRegistrationSubmit);
    form.reset();
  }

  if (btnGoogle) {
    btnGoogle.addEventListener("click", handleGoogleRegister);
  }
}

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initRegistrationPage);
} else {
  initRegistrationPage();
}
