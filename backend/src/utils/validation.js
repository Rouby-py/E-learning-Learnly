const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(value) {
  return EMAIL_REGEX.test(String(value || '').trim().toLowerCase());
}

function sanitizeString(value) {
  return String(value || '').trim();
}

function parsePositiveInteger(value) {
  const parsed = Number.parseInt(value, 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

function validatePassword(value) {
  const password = String(value || '');
  if (password.length < 6) {
    return 'Password must be at least 6 characters long.';
  }
  return null;
}

module.exports = {
  isValidEmail,
  sanitizeString,
  parsePositiveInteger,
  validatePassword
};
