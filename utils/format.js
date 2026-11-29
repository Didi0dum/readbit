const numberFormat = new Intl.NumberFormat('en');

export function formatReadingTime(minutes) {
  if (minutes < 0.5) return '< 1 min';
  return `≈ ${Math.round(minutes)} min`;
}

export function formatWordsLine(words, wpm) {
  return `${numberFormat.format(words)} words · at ${wpm} wpm`;
}

export function formatProgress(progress, minutesLeft) {
  const percent = `${Math.round(progress)}% read`;
  if (minutesLeft < 0.5) return percent;
  return `${percent} · ~${Math.round(minutesLeft)} min left`;
}

export function formatTimer(ms) {
  const tenths = Math.floor(ms / 100);
  const minutes = Math.floor(tenths / 600);
  const seconds = Math.floor((tenths % 600) / 10);
  return `${minutes}:${String(seconds).padStart(2, '0')}.${tenths % 10}`;
}
