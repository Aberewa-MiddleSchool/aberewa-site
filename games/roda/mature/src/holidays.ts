export type HolidayId =
  | 'new_years'
  | 'mardi_gras'
  | 'valentines'
  | 'st_patricks'
  | 'halloween'
  | 'winter_holidays';

export interface HolidayTheme {
  id: HolidayId;
  badgeText: string;
  hudBadgeText: string;
  primaryHex: string;
  secondaryHex: string;
  bgColor: number;
  borderColor: number;
  palette: readonly number[];
  skullIntroPrefix: string;
  skullWinSuffix: string;
}

/**
 * Anonymous Gregorian Easter algorithm — returns local Date of Easter Sunday for `year`.
 */
function getEasterDate(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1; // 0-indexed
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month, day);
}

function dayNumber(d: Date): number {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}

/**
 * Detects the active seasonal holiday from the player's local clock (`new Date()`).
 * Returns null when no seasonal holiday window is active.
 */
