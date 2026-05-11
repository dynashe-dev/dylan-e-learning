import { navigateToHomeByRole } from "./config/routes.js";
import { authService } from "./services/AuthService.js";
import type { UserRole, User } from "./interfaces.js";
import { Toast } from "./components/uiComponents.js";
import {
  LOGIN_FIELD_IDS,
  LOGIN_FORM_ID,
  readRememberedUserEmail,
  validateLoginCredentials,
  writeRememberedUserEmail,
} from "./utils/loginForm.js";
import { getInputElement } from "./utils/dom.js";

function showToast(
  message: string,
  type: "success" | "error" | undefined = undefined
) {
  Toast.show(message, type);
}

function handleGoogleLogin(event: Event) {
  event.preventDefault();
  const randomEmail = `user${Math.floor(Math.random() * 10000)}@gmail.com`;
  const mockPassword = "password123";
  const registered = authService.register("Google User", randomEmail, mockPassword);
  if (!registered) {
    showToast("Could not complete Google sign-in.", "error");
    return;
  }
  const user = authService.login(randomEmail, mockPassword);
  if (user) {
    writeRememberedUserEmail(user.email);
    showToast("Logged in via Google simulation", "success");
    window.setTimeout(() => navigateToHomeByRole(user), 1000);
  }
}

let pendingRoleValidation: UserRole | null = null;
let pendingUserCredentials: { email: string; pass: string; remember: boolean } | null = null;

function handleLoginSubmit(event: Event) {
  event.preventDefault();

  if (pendingRoleValidation) {
    const secureCodeInput = document.getElementById("secureCode") as HTMLInputElement;
    const code = secureCodeInput.value.trim();

    if (!code) {
      showToast("Secure code is required.", "error");
      return;
    }

    if (pendingRoleValidation === "admin" && code !== "ADMIN123") {
      showToast("Invalid admin secure code.", "error");
      return;
    }

    if (pendingRoleValidation === "instructor" && code !== "INST123") {
      showToast("Invalid instructor secure code.", "error");
      return;
    }

    if (pendingUserCredentials) {
      completeLogin(pendingUserCredentials.email, pendingUserCredentials.pass, pendingUserCredentials.remember);
    }
    return;
  }

  const emailInput = getInputElement(LOGIN_FIELD_IDS.email);
  const passwordInput = getInputElement(LOGIN_FIELD_IDS.password);
  const rememberMeInput = getInputElement(LOGIN_FIELD_IDS.remember);

  if (!emailInput || !passwordInput) return;

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const remember = rememberMeInput?.checked || false;

  const validationError = validateLoginCredentials(email, password);
  if (validationError) {
    showToast(validationError, "error");
    return;
  }

  const trimmedEmail = email.trim().toLowerCase();

  const attemptsKey = `loginAttempts_${trimmedEmail}`;
  const attempts = parseInt(localStorage.getItem(attemptsKey) || "0", 10);
  if (attempts >= 3) {
    showToast("Account locked due to too many failed attempts.", "error");
    return;
  }

  const matchedUser = authService.getAllUsers().find(u => u.email === trimmedEmail && u.password === password);

  if (matchedUser) {
    localStorage.removeItem(attemptsKey);
    if (matchedUser.role === "admin" || matchedUser.role === "instructor") {
      // Intercept for secure code
      pendingRoleValidation = matchedUser.role;
      pendingUserCredentials = { email, pass: password, remember };
      
      const secureCodeContainer = document.getElementById("secureCodeContainer");
      if (secureCodeContainer) {
        secureCodeContainer.classList.remove("hidden");
        const btnText = document.querySelector("#loginForm button span");
        if (btnText) btnText.textContent = "Verify Code";
        const emailField = document.getElementById(LOGIN_FIELD_IDS.email) as HTMLInputElement;
        const passField = document.getElementById(LOGIN_FIELD_IDS.password) as HTMLInputElement;
        if (emailField) emailField.readOnly = true;
        if (passField) passField.readOnly = true;
      }
      return;
    }

    // Standard user login
    completeLogin(email, password, remember);
  } else {
    const newAttempts = attempts + 1;
    localStorage.setItem(attemptsKey, newAttempts.toString());
    const remaining = 3 - newAttempts;
    if (remaining > 0) {
      showToast(`Invalid email or password. ${remaining} attempts remaining.`, "error");
    } else {
      showToast("Account locked due to too many failed attempts.", "error");
    }
  }
}

function completeLogin(email: string, pass: string, remember: boolean) {
  const user = authService.login(email, pass);
  if (user) {
    if (remember) {
      writeRememberedUserEmail(email);
    } else {
      writeRememberedUserEmail(null);
    }
    showToast(`Welcome back, ${user.fullname}!`, "success");
    window.setTimeout(() => navigateToHomeByRole(user), 1000);
  }
}

function resetLoginForm() {
  const loginForm = document.getElementById(LOGIN_FORM_ID) as HTMLFormElement | null;
  loginForm?.reset();
  pendingRoleValidation = null;
  pendingUserCredentials = null;

  const secureCodeContainer = document.getElementById("secureCodeContainer");
  if (secureCodeContainer) {
    secureCodeContainer.classList.add("hidden");
  }

  const secureCodeInput = document.getElementById("secureCode") as HTMLInputElement | null;
  if (secureCodeInput) {
    secureCodeInput.value = "";
  }

  const btnText = document.querySelector("#loginForm button span");
  if (btnText) {
    btnText.textContent = "Sign In";
  }

  const emailField = document.getElementById(LOGIN_FIELD_IDS.email) as HTMLInputElement | null;
  const passField = document.getElementById(LOGIN_FIELD_IDS.password) as HTMLInputElement | null;
  if (emailField) emailField.readOnly = false;
  if (passField) passField.readOnly = false;
}

function restoreRememberedUser() {
  const rememberedEmail = readRememberedUserEmail();
  const emailInput = getInputElement(LOGIN_FIELD_IDS.email);
  const rememberMeInput = getInputElement(LOGIN_FIELD_IDS.remember);

  if (rememberedEmail) {
    if (emailInput) emailInput.value = rememberedEmail;
    if (rememberMeInput) rememberMeInput.checked = true;
  } else {
    if (emailInput) emailInput.value = "";
    if (rememberMeInput) rememberMeInput.checked = false;
  }
}

function initAuthPage() {
  const loginForm = document.getElementById(LOGIN_FORM_ID) as HTMLFormElement | null;
  const btnGoogle = document.getElementById("btnGoogle") as HTMLButtonElement | null;

  if (btnGoogle) {
    btnGoogle.addEventListener("click", handleGoogleLogin);
  }

  if (loginForm) {
    loginForm.addEventListener("submit", handleLoginSubmit);
    resetLoginForm();
  }

  restoreRememberedUser();
}

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAuthPage);
} else {
  initAuthPage();
}
