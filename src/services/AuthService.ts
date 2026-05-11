import { AUTH_ROUTES } from "../config/routes.js";
import { UserRepository } from "../repositories/UserRepository.js";
import { store } from "../state/GlobalStore.js";
import type { User, UserRole } from "../interfaces.js";

export class AuthService {
  constructor() {}

  public register(fullname: string, email: string, password: string, role: UserRole = "student"): User | null {
    const trimmedEmail = email.trim().toLowerCase();
    const users = store.getUsers();

    if (users.some(u => u.email === trimmedEmail)) {
      return null;
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      fullname: fullname.trim(),
      email: trimmedEmail,
      password,
      role: role,
    };

    store.addUser(newUser);
    UserRepository.syncLegacyStudents(newUser);
    return newUser;
  }

  public login(email: string, password: string): User | null {
    const trimmedEmail = email.trim().toLowerCase();
    const users = store.getUsers();
    const matched = users.find(u => u.email === trimmedEmail && u.password === password);

    if (matched) {
      store.setCurrentUser(matched);
      return matched;
    }
    return null;
  }

  public logout(): void {
    store.setCurrentUser(null);
  }

  public getCurrentUser(): User | null {
    return store.getCurrentUser();
  }

  public isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }

  public isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user?.role === "admin";
  }

  public requireAuth(): User | null {
    const user = this.getCurrentUser();
    if (!user) {
      window.location.href = AUTH_ROUTES.login;
      return null;
    }
    return user;
  }

  public requireAdmin(): User | null {
    const user = this.requireAuth();
    if (!user) return null;
    if (user.role !== "admin") {
      window.location.href = AUTH_ROUTES.login;
      return null;
    }
    return user;
  }

  public getAllUsers(): User[] {
    return store.getUsers();
  }
}

export const authService = new AuthService();
