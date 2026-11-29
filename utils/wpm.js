export const MIN_WPM = 50;
export const MAX_WPM = 1000;

export function parseWpm(text) {
  const trimmed = text.trim();
  if (!/^\d+$/.test(trimmed)) return null;

  const wpm = Number(trimmed);
  if (wpm < MIN_WPM || wpm > MAX_WPM) return null;
  return wpm;
}
