export function validatePassword(password) {
  const failures = [];
  if (typeof password !== 'string' || password.length < 10) failures.push('TOO_SHORT');
  if (typeof password !== 'string' || !/[A-Z]/.test(password)) failures.push('MISSING_UPPERCASE');
  if (typeof password !== 'string' || !/[a-z]/.test(password)) failures.push('MISSING_LOWERCASE');
  if (typeof password !== 'string' || !/[0-9]/.test(password)) failures.push('MISSING_DIGIT');
  return failures;
}

export function validateEmail(email) {
  if (typeof email !== 'string' || /\s/.test(email)) return false;
  const parts = email.split('@');
  if (parts.length !== 2 || !parts[0] || !parts[1]) return false;
  const labels = parts[1].split('.');
  return labels.length >= 2
    && labels.every(Boolean)
    && /^[A-Za-z]{2,}$/.test(labels.at(-1));
}

export function validateMember(form) {
  if (typeof form?.name !== 'string' || !form.name.trim()) throw new Error('INVALID_NAME');
  if (!validateEmail(form.email)) throw new Error('INVALID_EMAIL');
  if (validatePassword(form.password).length > 0) throw new Error('INVALID_PASSWORD');
  if (!Number.isInteger(form.age) || form.age < 13 || form.age > 120) {
    throw new Error('INVALID_AGE');
  }
  return true;
}
