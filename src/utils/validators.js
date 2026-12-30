/**
 * validators.js — Form validation helpers
 * Returns error string or null for each field.
 *
 * @author Neeraj Yadav
 */

/** Validate email format */
export function validateEmail(value) {
  if (!value || !value.trim()) return 'Email is required.';
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(value.trim())) return 'Please enter a valid email address.';
  return null;
}

/** Validate phone number (10-digit Indian format) */
export function validatePhone(value) {
  if (!value || !value.trim()) return 'Phone number is required.';
  const re = /^[6-9]\d{9}$/;
  if (!re.test(value.trim())) return 'Enter a valid 10-digit phone number.';
  return null;
}

/** Validate non-empty field */
export function validateRequired(value, label = 'This field') {
  if (!value || !String(value).trim()) return `${label} is required.`;
  return null;
}

/** Validate name — only letters and spaces */
export function validateName(value) {
  if (!value || !value.trim()) return 'Full name is required.';
  if (value.trim().length < 2) return 'Name must be at least 2 characters.';
  if (!/^[a-zA-Z\s.]+$/.test(value.trim())) return 'Name can only contain letters and spaces.';
  return null;
}

/**
 * Validate password strength
 * Returns { error: string|null, strength: 0-4, label: string }
 */
export function validatePassword(value) {
  if (!value) return { error: 'Password is required.', strength: 0, label: 'None' };

  let score = 0;
  if (value.length >= 8)              score++;
  if (/[A-Z]/.test(value))           score++;
  if (/[0-9]/.test(value))           score++;
  if (/[^A-Za-z0-9]/.test(value))   score++;

  const labels = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];
  const label = labels[score] || 'Very Weak';

  if (value.length < 6) return { error: 'Password must be at least 6 characters.', strength: score, label };
  if (score < 2)        return { error: 'Password is too weak.', strength: score, label };

  return { error: null, strength: score, label };
}

/** Validate confirm password matches */
export function validateConfirmPassword(password, confirm) {
  if (!confirm) return 'Please confirm your password.';
  if (password !== confirm) return 'Passwords do not match.';
  return null;
}
