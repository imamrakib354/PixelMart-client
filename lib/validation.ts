// Validation shared by the auth forms (instant feedback) and Better Auth's server hook (real check).

export const PASSWORD_MIN_LENGTH = 6

/** Returns a user-facing message for the first broken password rule, or null when valid. */
export function getPasswordError(password: string): string | null {
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`
  }
  if (!/[a-z]/.test(password)) {
    return "Password must include a lowercase letter."
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must include an uppercase letter."
  }
  return null
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Returns a user-facing message when the email is empty or malformed, otherwise null. */
export function getEmailError(email: string): string | null {
  if (!email) return "Email is required."
  if (!EMAIL_PATTERN.test(email)) return "Enter a valid email address."
  return null
}

/** True for absolute https URLs (profile photo links must be https). */
export function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:"
  } catch {
    return false
  }
}
