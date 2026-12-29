/**
 * Local calendar date utilities (avoids UTC offset shifts).
 */

export function toISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function fromISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0);
}

export function getTodayISO(): string {
  return toISODate(new Date());
}

export function addDays(iso: string, delta: number): string {
  const d = fromISODate(iso);
  d.setDate(d.getDate() + delta);
  return toISODate(d);
}

export function diffDays(fromISO: string, toISO: string): number {
  const a = fromISODate(fromISO);
  const b = fromISODate(toISO);
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((b.getTime() - a.getTime()) / msPerDay);
}

export function getDayOfWeek(iso: string): number {
  return fromISODate(iso).getDay();
}

export function formatWeekdayLong(iso: string): string {
  return fromISODate(iso).toLocaleDateString('en-US', { weekday: 'long' });
}

export function formatWeekdayShort(iso: string): string {
  return fromISODate(iso).toLocaleDateString('en-US', { weekday: 'short' });
}

export function formatMonthDay(iso: string): string {
  return fromISODate(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function formatEditorialHeading(iso: string): string {
  return fromISODate(iso).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
  });
}

export function formatFullDate(iso: string): string {
  return fromISODate(iso).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatMonthShort(iso: string): string {
  return fromISODate(iso).toLocaleDateString('en-US', { month: 'short' });
}

export function getRelativeDayLabel(iso: string, todayISO = getTodayISO()): string {
  const delta = diffDays(todayISO, iso);
  if (delta === 0) return 'Today';
  if (delta === -1) return 'Yesterday';
  if (delta === 1) return 'Tomorrow';
  return formatWeekdayLong(iso);
}

/**
 * Returns the 7 days of the week (Monday through Sunday) containing centerISO.
 */
export function getWeekStripDates(centerISO: string): string[] {
  const day = getDayOfWeek(centerISO);
  // Shift so Monday = 0 ... Sunday = 6
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const mondayISO = addDays(centerISO, mondayOffset);
  return Array.from({ length: 7 }, (_, i) => addDays(mondayISO, i));
}

/**
 * Returns an ascending array of ISO dates from startISO to endISO inclusive.
 */
export function getDateSeries(startISO: string, endISO: string): string[] {
  const total = diffDays(startISO, endISO);
  if (total < 0) return [];
  return Array.from({ length: total + 1 }, (_, i) => addDays(startISO, i));
}

export function formatScheduleLabel(days: number[]): string {
  const sorted = [...new Set(days)].sort((a, b) => a - b);
  if (sorted.length === 7) return 'Daily';
  if (
    sorted.length === 5 &&
    sorted[0] === 1 &&
    sorted[1] === 2 &&
    sorted[2] === 3 &&
    sorted[3] === 4 &&
    sorted[4] === 5
  ) {
    return 'Weekdays';
  }
  if (sorted.length === 2 && sorted[0] === 0 && sorted[1] === 6) {
    return 'Weekends';
  }
  const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return sorted.map((d) => names[d]).join(', ');
}
