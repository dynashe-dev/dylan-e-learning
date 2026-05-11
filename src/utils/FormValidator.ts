export class FormValidator {
  public static validateEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  public static validatePassword(password: string): boolean {
    // At least 8 characters
    return password.length >= 8;
  }

  public static validateFullname(name: string): boolean {
    return name.trim().length >= 3;
  }
}
