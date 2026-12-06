import { formatDateDDMMYYYY } from '../../lib/formatters';

const SAO_PAULO_TIME_ZONE = 'America/Sao_Paulo';

interface CompetenceParts {
  year: number;
  month: number;
}

function parseCompetence(competence: string): CompetenceParts {
  const [year, month] = competence.split('-').map(Number);
  return { year, month };
}

/** Current competence in the São Paulo calendar (the API's calendar). */
export function currentCompetence(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: SAO_PAULO_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
  }).formatToParts(now);

  const year = parts.find((part) => part.type === 'year')?.value;
  const month = parts.find((part) => part.type === 'month')?.value;

  if (!year || !month) {
    const fallback = new Date();
    return `${fallback.getUTCFullYear()}-${String(fallback.getUTCMonth() + 1).padStart(2, '0')}`;
  }

  return `${year}-${month}`;
}

export function shiftCompetence(competence: string, delta: number): string {
  const { year, month } = parseCompetence(competence);
  const shifted = new Date(Date.UTC(year, month - 1 + delta, 1, 12));
  return `${shifted.getUTCFullYear()}-${String(shifted.getUTCMonth() + 1).padStart(2, '0')}`;
}

export function competenceLabel(
  competence: string,
  locale: string
): string {
  const { year, month } = parseCompetence(competence);
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1, 12)));
}

/** Compact heading used in execution modals: "Dezembro / 2026". */
export function competenceHeadingLabel(
  competence: string,
  locale: string
): string {
  const label = competenceLabel(competence, locale);
  const capitalized = label.charAt(0).toUpperCase() + label.slice(1);

  if (/\sde\s/i.test(capitalized)) {
    return capitalized.replace(/\sde\s/i, ' / ');
  }

  return capitalized.replace(/\s(\d{4})$/, ' / $1');
}

/** Same rule as the backend: dayOfMonth capped to the last day of the month. */
export function dueDateForCompetence(
  competence: string,
  dayOfMonth: number
): Date {
  const { year, month } = parseCompetence(competence);
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const day = Math.min(Math.max(1, dayOfMonth), lastDay);
  return new Date(Date.UTC(year, month - 1, day, 12));
}

export function dueDateLabel(
  competence: string,
  dayOfMonth: number
): string {
  return formatDateDDMMYYYY(
    dueDateForCompetence(competence, dayOfMonth).toISOString()
  );
}
