import { AUTH_ROUTES, navigateToHomeByRole } from "../config/routes.js";
import { authService } from "../services/AuthService.js";

/**
 * Shared OAuth-style demo flows. All writes go through {@link authService} and
 * {@link GlobalStore}; {@link AuthService.register} also syncs legacy `Students` storage.
 */
export class AuthActions {
  static handleGoogleMockLogin(): void {
    const randomEmail = `user${Math.floor(Math.random() * 10000)}@gmail.com`;
    const mockPassword = Math.random().toString(36).slice(-8);
    const registered = authService.register("Google User", randomEmail, mockPassword);
    if (!registered) {
      return;
    }
    const user = authService.login(randomEmail, mockPassword);
    if (!user) {
      return;
    }
    localStorage.setItem(AUTH_ROUTES.rememberedUserKey, user.email);
    navigateToHomeByRole(user);
  }

  static handleGoogleMockRegister(): void {
    const randomEmail = `user${Math.floor(Math.random() * 10000)}@gmail.com`;
    const mockPassword = Math.random().toString(36).slice(-8);
    const user = authService.register("Google User", randomEmail, mockPassword);
    if (!user) {
      window.alert("Could not complete registration. Try again.");
      return;
    }
    window.location.href = AUTH_ROUTES.login;
  }
}
