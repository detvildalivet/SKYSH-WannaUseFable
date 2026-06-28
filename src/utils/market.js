function normalizePosition(rate, maxAbs = 0.2) {
  if (!isFinite(rate)) return 0.5;
  const clamped = Math.max(-maxAbs, Math.min(maxAbs, rate));
  return (clamped + maxAbs) / (2 * maxAbs);
}

function charX(rate, trackWidth, charWidth, pad = 0, maxAbs = 0.2) {
  const usable = trackWidth - charWidth - pad * 2;
  return pad + normalizePosition(rate, maxAbs) * usable;
}

function marketMood(rates) {
  if (!rates || rates.length === 0) return "sunny";
  const avg = rates.reduce((s, r) => s + (Number(r) || 0), 0) / rates.length;
  return avg >= 0 ? "sunny" : "cloudy";
}

function kimchiSign(usdtRate) {
  return (Number(usdtRate) || 0) >= 0 ? "shine" : "rain";
}

module.exports = { normalizePosition, charX, marketMood, kimchiSign };
