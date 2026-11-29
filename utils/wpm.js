export const MIN_WPM = 50;
export const MAX_WPM = 1000;

export function parseWpm(text) {
  const trimmed = text.trim();
  if (!/^\d+$/.test(trimmed)) return null;

  const wpm = Number(trimmed);
  if (wpm < MIN_WPM || wpm > MAX_WPM) return null;
  return wpm;
}

export function measureWpm(words, ms) {
  return Math.round(words / (ms / 60000) / 5) * 5;
}
