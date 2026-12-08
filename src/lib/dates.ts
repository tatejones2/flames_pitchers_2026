import { addDays, differenceInCalendarDays, format, isValid } from 'date-fns';

const ISO_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Parse a "YYYY-MM-DD" string as a LOCAL date (never UTC). */
export function fromISO(iso: string): Date {
  const m = ISO_RE.exec(iso);
  if (!m) return new Date(NaN);
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

/** Format a Date as a local "YYYY-MM-DD". */
export function toISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function todayISO(): string {
  return toISO(new Date());
}

export function isValidISO(iso: string | null | undefined): iso is string {
  return !!iso && ISO_RE.test(iso) && isValid(fromISO(iso)) && toISO(fromISO(iso)) === iso;
}

export function shiftISO(iso: string, days: number): string {
  return toISO(addDays(fromISO(iso), days));
}

export function daysBetween(fromIso: string, toIso: string): number {
  return differenceInCalendarDays(fromISO(toIso), fromISO(fromIso));
}

/** e.g. fmt("2026-12-08", "EEE · MMM d, yyyy") */
export function fmt(iso: string, pattern: string): string {
  return format(fromISO(iso), pattern);
}

export function rangeISO(start: string, end: string): string[] {
  const out: string[] = [];
  const n = daysBetween(start, end);
  for (let i = 0; i <= n; i++) out.push(shiftISO(start, i));
  return out;
}
