/**
 * sanitize.ts – XSS prevention utilities
 * Use these helpers whenever inserting user-controlled data into the DOM.
 */

/**
 * Escapes HTML special characters from a string so it is safe to
 * embed inside innerHTML / template literals.
 */
export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Strips all HTML tags from a string, returning plain text only.
 * Useful for search queries and form inputs before storage.
 */
export function stripTags(str: string): string {
  const div = document.createElement("div");
  div.innerHTML = str;
  return div.textContent ?? div.innerText ?? "";
}

/**
 * Validates and sanitises an email address string.
 * Returns the lowercase trimmed value or null if invalid.
 */
export function sanitizeEmail(email: string): string | null {
  const trimmed = email.trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(trimmed) ? trimmed : null;
}

/**
 * Sanitises a plain text field (name, title, description).
 * Trims whitespace and enforces a max character length.
 */
export function sanitizeText(input: string, maxLength = 500): string {
  return escapeHtml(input.trim().slice(0, maxLength));
}
