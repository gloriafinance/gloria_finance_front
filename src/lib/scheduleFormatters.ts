import type { SupportedLang } from '../i18n/translations';

const localeByLang: Record<SupportedLang, string> = {
  'pt-BR': 'pt-BR',
  es: 'es-VE',
  en: 'en-US',
};

function resolveTimezone(timezone?: string): string | undefined {
  const candidate = timezone?.trim();
  if (!candidate) return undefined;

  try {
    new Intl.DateTimeFormat('en-US', { timeZone: candidate });
    return candidate;
  } catch {
    return undefined;
  }
}

function toDate(iso?: string): Date | null {
  if (!iso) return null;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatScheduleDate(
  iso: string | undefined,
  timezone: string | undefined,
  lang: SupportedLang
): string {
  const date = toDate(iso);
  if (!date) return '—';

  const timeZone = resolveTimezone(timezone);

  try {
    return new Intl.DateTimeFormat(localeByLang[lang], {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      ...(timeZone ? { timeZone } : {}),
    }).format(date);
  } catch {
    return '—';
  }
}

export function formatScheduleTime(
  iso: string | undefined,
  timezone: string | undefined,
  lang: SupportedLang
): string {
  const date = toDate(iso);
  if (!date) return '—';

  const timeZone = resolveTimezone(timezone);

  try {
    return new Intl.DateTimeFormat(localeByLang[lang], {
      hour: '2-digit',
      minute: '2-digit',
      ...(timeZone ? { timeZone } : {}),
    }).format(date);
  } catch {
    return '—';
  }
}

export function formatScheduleTimeRange(
  startsAt: string | undefined,
  endsAt: string | undefined,
  timezone: string | undefined,
  lang: SupportedLang
): string {
  const start = formatScheduleTime(startsAt, timezone, lang);
  const end = formatScheduleTime(endsAt, timezone, lang);

  if (start === '—' && end === '—') return '—';
  if (start === '—') return end;
  if (end === '—') return start;

  return `${start} – ${end}`;
}

function getTimeZoneOffsetMs(date: Date, timeZone: string): number {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const values: Record<string, string> = {};
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== 'literal') values[part.type] = part.value;
  }

  const asUtc = Date.UTC(
    Number(values.year),
    Number(values.month) - 1,
    Number(values.day),
    Number(values.hour),
    Number(values.minute),
    Number(values.second)
  );

  return asUtc - date.getTime();
}

/**
 * Converts a `datetime-local` wall-clock value (e.g. `2026-12-13T11:00`)
 * interpreted in the given IANA timezone into an ISO instant.
 */
export function fromZonedDateTimeInput(
  value: string,
  timezone?: string
): string {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!match) {
    const fallback = new Date(value);
    return Number.isNaN(fallback.getTime()) ? '' : fallback.toISOString();
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute, 0);

  const target = resolveTimezone(timezone);
  if (!target) return new Date(utcGuess).toISOString();

  try {
    const firstOffset = getTimeZoneOffsetMs(new Date(utcGuess), target);
    let result = new Date(utcGuess - firstOffset);
    const secondOffset = getTimeZoneOffsetMs(result, target);
    result = new Date(utcGuess - secondOffset);
    return result.toISOString();
  } catch {
    return new Date(utcGuess).toISOString();
  }
}

/**
 * Converts an ISO instant into a `datetime-local` value rendered in the given
 * IANA timezone (e.g. `2026-12-13T11:00`).
 */
export function toZonedDateTimeInput(
  iso: string | undefined,
  timezone?: string
): string {
  const date = toDate(iso);
  if (!date) return '';

  const target = resolveTimezone(timezone);

  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      ...(target ? { timeZone: target } : {}),
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });

    const values: Record<string, string> = {};
    for (const part of formatter.formatToParts(date)) {
      if (part.type !== 'literal') values[part.type] = part.value;
    }

    return `${values.year}-${values.month}-${values.day}T${values.hour}:${values.minute}`;
  } catch {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
      date.getDate()
    )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }
}

export function getScheduleDayParts(
  iso: string | undefined,
  timezone: string | undefined,
  lang: SupportedLang
): { day: string; month: string } {
  const date = toDate(iso);
  if (!date) return { day: '—', month: '' };

  const timeZone = resolveTimezone(timezone);
  const locale = localeByLang[lang];

  try {
    const day = new Intl.DateTimeFormat(locale, {
      day: '2-digit',
      ...(timeZone ? { timeZone } : {}),
    }).format(date);

    const month = new Intl.DateTimeFormat(locale, {
      month: 'short',
      ...(timeZone ? { timeZone } : {}),
    })
      .format(date)
      .replace('.', '')
      .toUpperCase();

    return { day, month };
  } catch {
    return { day: '—', month: '' };
  }
}
