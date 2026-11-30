const numberFormat = new Intl.NumberFormat('en');
const minuteFormat = new Intl.NumberFormat('en', { style: 'unit', unit: 'minute' });
const percentFormat = new Intl.NumberFormat('en', { style: 'percent' });
const timerFormat = new Intl.DurationFormat('en', { style: 'digital', hoursDisplay: 'auto', fractionalDigits: 1 });

export function formatReadingTime(minutes) {
  if (minutes < 0.5) return `< ${minuteFormat.format(1)}`;
  return `≈ ${minuteFormat.format(Math.round(minutes))}`;
}

export function formatWordsLine(words, wpm) {
  return `${numberFormat.format(words)} words at ${wpm} wpm`;
}

export function formatProgress(progress, minutesLeft) {
  const percent = `${percentFormat.format(progress / 100)} read`;
  if (minutesLeft < 0.5) return percent;
  return `${percent}, ~${minuteFormat.format(Math.round(minutesLeft))} left`;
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
  return timerFormat.format({
    minutes: Math.floor(ms / 60000),
    seconds: Math.floor(ms / 1000) % 60,
    milliseconds: Math.floor(ms % 1000),
  });
}
