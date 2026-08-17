export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Mirrors the backend's password policy: 8+ chars, upper, lower, digit, special char.
export const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+=-]).{8,}$/;

export const isValidPassword = (password) => PASSWORD_PATTERN.test(password);

export const passwordRequirementsText =
  'At least 8 characters, with an uppercase letter, a lowercase letter, a digit, and a special character.';

export const validateRegisterForm = (values) => {
  const errors = {};

  if (!values.fullName || values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters';
  }
  if (!values.email || !isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address';
  }
  if (!values.password || !isValidPassword(values.password)) {
    errors.password = passwordRequirementsText;
  }
  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
};

export const validateLoginForm = (values) => {
  const errors = {};

  if (!values.email || !isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address';
  }
  if (!values.password) {
    errors.password = 'Password is required';
  }

  return errors;
};
