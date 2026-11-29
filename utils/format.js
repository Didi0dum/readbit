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

export function formatBadge(minutes) {
  if (minutes < 0.5) return '<1m';

  const total = Math.round(minutes);
  if (total < 60) return `${total}m`;

  const hours = Math.floor(total / 60);
  const rest = total % 60;
  if (rest === 0) return `${hours}h`;

  const text = rest < 10 ? `${hours}h${rest}m` : `${hours}h${rest}`;
  return text.length <= 4 ? text : `${Math.round(total / 60)}h`;
}

export function formatTimer(ms) {
  const tenths = Math.floor(ms / 100);
  const minutes = Math.floor(tenths / 600);
  const seconds = Math.floor((tenths % 600) / 10);
  return `${minutes}:${String(seconds).padStart(2, '0')}.${tenths % 10}`;
}
