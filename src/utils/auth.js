const MAX_LIMIT = 5000000;

function clampLimit(n) {
  const v = Number(n);
  if (!isFinite(v) || isNaN(v)) return 0;
  return Math.max(0, Math.min(MAX_LIMIT, Math.floor(v)));
}

function isValidPassword(pw) {
  return typeof pw === "string" && /^[0-9]{4,6}$/.test(pw);
}

function verify(inputHash, storedHash) {
  return Boolean(inputHash) && inputHash === storedHash;
}

module.exports = { clampLimit, isValidPassword, verify, MAX_LIMIT };
