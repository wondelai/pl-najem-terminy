/**
 * Czysty silnik obliczeń terminów procesowych i urzędowych w Polsce (przyszlo.pl):
 * - Pełny kalendarz polskich dni ustawowo wolnych od pracy (w tym Wigilia 24 grudnia
 *   od 2025 r., ustawa z 6.12.2024 r.) + święta ruchome wg algorytmu Wielkanocy.
 * - Przesunięcie końca terminu przypadającego w sobotę lub dzień ustawowo wolny od pracy
 *   na następny dzień roboczy (art. 115 KC, art. 165 § 1 KPC, art. 57 § 4 KPA).
 * - Fikcja doręczenia podwójnego awiza 7 + 7 dni (art. 139 KPC / art. 44 KPA).
 */

export interface HolidayEntry {
  iso: string;
  name: string;
}

export function parseIsoDate(raw: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!match) { return null; }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year
    || date.getUTCMonth() !== month - 1
    || date.getUTCDate() !== day
  ) {
    return null;
  }
  return date;
}

export function formatIsoDate(date: Date): string {
  const y = String(date.getUTCFullYear()).padStart(4, '0');
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysUtc(date: Date, days: number): Date {
  const copy = new Date(date.getTime());
  copy.setUTCDate(copy.getUTCDate() + days);
  return copy;
}

/** Algorytm Meeusa/Jonesa/Butchera dla daty Wielkanocy w kalendarzu gregoriańskim. */
export function getEasterSundayUtc(year: number): Date {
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
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

/** Zwraca mapę ISO -> nazwa dnia ustawowo wolnego od pracy w Polsce w podanym roku. */
export function getPolishHolidays(year: number): Map<string, string> {
  const map = new Map<string, string>();
  const put = (month: number, day: number, name: string): void => {
    const iso = formatIsoDate(new Date(Date.UTC(year, month - 1, day)));
    map.set(iso, name);
  };

  put(1, 1, 'Nowy Rok');
  put(1, 6, 'Święto Trzech Króli');
  put(5, 1, 'Święto Pracy');
  put(5, 3, 'Święto Konstytucji 3 Maja');
  put(8, 15, 'Wniebowzięcie NMP');
  put(11, 1, 'Wszystkich Świętych');
  put(11, 11, 'Narodowe Święto Niepodległości');
  if (year >= 2025) {
    put(12, 24, 'Wigilia Bożego Narodzenia (ustawowo wolna od 2025 r.)');
  }
  put(12, 25, 'Pierwszy dzień Bożego Narodzenia');
  put(12, 26, 'Drugi dzień Bożego Narodzenia');

  const easter = getEasterSundayUtc(year);
  map.set(formatIsoDate(easter), 'Wielkanoc');
  map.set(formatIsoDate(addDaysUtc(easter, 1)), 'Poniedziałek Wielkanocny');
  map.set(formatIsoDate(addDaysUtc(easter, 49)), 'Zielone Świątki');
  map.set(formatIsoDate(addDaysUtc(easter, 60)), 'Boże Ciało');

  return map;
}

const WEEKDAY_PL = [
  'niedziela',
  'poniedziałek',
  'wtorek',
  'środa',
  'czwartek',
  'piątek',
  'sobota',
];

export function getWeekdayPl(iso: string): string {
  const date = parseIsoDate(iso);
  if (!date) { return ''; }
  return WEEKDAY_PL[date.getUTCDay()] ?? '';
}

export function formatPlDateFull(iso: string): string {
  const date = parseIsoDate(iso);
  if (!date) { return iso; }
  const months = [
    'stycznia',
    'lutego',
    'marca',
    'kwietnia',
    'maja',
    'czerwca',
    'lipca',
    'sierpnia',
    'września',
    'października',
    'listopada',
    'grudnia',
  ];
  const dayName = WEEKDAY_PL[date.getUTCDay()] ?? '';
  const monthName = months[date.getUTCMonth()] ?? '';
  return `${dayName}, ${date.getUTCDate()} ${monthName} ${date.getUTCFullYear()} r.`;
}

function getNonWorkingReason(date: Date, cache: Map<number, Map<string, string>>): string | null {
  const year = date.getUTCFullYear();
  let holidays = cache.get(year);
  if (!holidays) {
    holidays = getPolishHolidays(year);
    cache.set(year, holidays);
  }
  const iso = formatIsoDate(date);
  const holiday = holidays.get(iso);
  if (holiday) { return holiday; }
  const dow = date.getUTCDay();
  if (dow === 6) { return 'sobota (art. 115 KC / art. 57 § 4 KPA)'; }
  if (dow === 0) { return 'niedziela'; }
  return null;
}

export interface SkippedDay {
  dateIso: string;
  reason: string;
}

export interface DeadlineInput {
  mode: 'odebrane' | 'awizo';
  startDateIso: string;
  termDays: number;
  todayIso?: string;
}

export interface DeadlineResult {
  mode: 'odebrane' | 'awizo';
  inputDateIso: string;
  secondNoticeDateIso: string | null;
  effectiveServiceDateIso: string;
  serviceShiftedDays: Array<SkippedDay>;
  rawEndDateIso: string;
  finalDeadlineDateIso: string;
  skippedDays: Array<SkippedDay>;
  termDays: number;
  daysLeftFromToday: number | null;
}

interface WorkingDayShift {
  finalDate: Date;
  skipped: Array<SkippedDay>;
}

function shiftToWorkingDay(
  start: Date,
  cache: Map<number, Map<string, string>>,
): WorkingDayShift {
  let cursor = new Date(start.getTime());
  const skipped: Array<SkippedDay> = [];
  for (let guard = 0; guard < 15; guard++) {
    const reason = getNonWorkingReason(cursor, cache);
    if (!reason) { break; }
    skipped.push({ dateIso: formatIsoDate(cursor), reason });
    cursor = addDaysUtc(cursor, 1);
  }
  return { finalDate: cursor, skipped };
}

/**
 * Oblicza ostatni dzień terminu procesowego lub administracyjnego z uwzględnieniem:
 * - fikcji doręczenia awiza (7 + 7 dni = 14 dni od pozostawienia pierwszego zawiadomienia,
 *   z przesunięciem końca okresu odbioru, jeśli 14. dzień wypada w dzień wolny/sobotę),
 * - przesunięcia końca właściwego terminu z soboty, niedzieli i świąt (w tym 24 grudnia).
 */
export function calculateProceduralDeadline(input: DeadlineInput): DeadlineResult {
  const startDate = parseIsoDate(input.startDateIso) ?? new Date(Date.UTC(2026, 11, 1));
  const termDays = Math.min(90, Math.max(1, Math.round(input.termDays)));
  const holidayCache = new Map<number, Map<string, string>>();

  let secondNoticeDateIso: string | null = null;
  let effectiveServiceDate = startDate;
  let serviceShiftedDays: Array<SkippedDay> = [];

  if (input.mode === 'awizo') {
    secondNoticeDateIso = formatIsoDate(addDaysUtc(startDate, 8));
    const rawPickupEnd = addDaysUtc(startDate, 14);
    const shiftedService = shiftToWorkingDay(rawPickupEnd, holidayCache);
    effectiveServiceDate = shiftedService.finalDate;
    serviceShiftedDays = shiftedService.skipped;
  }

  const rawEndDate = addDaysUtc(effectiveServiceDate, termDays);
  const shiftedDeadline = shiftToWorkingDay(rawEndDate, holidayCache);

  let daysLeftFromToday: number | null = null;
  if (input.todayIso) {
    const today = parseIsoDate(input.todayIso);
    if (today) {
      const diffMs = shiftedDeadline.finalDate.getTime() - today.getTime();
      daysLeftFromToday = Math.round(diffMs / 86_400_000);
    }
  }

  return {
    mode: input.mode,
    inputDateIso: formatIsoDate(startDate),
    secondNoticeDateIso,
    effectiveServiceDateIso: formatIsoDate(effectiveServiceDate),
    serviceShiftedDays,
    rawEndDateIso: formatIsoDate(rawEndDate),
    finalDeadlineDateIso: formatIsoDate(shiftedDeadline.finalDate),
    skippedDays: shiftedDeadline.skipped,
    termDays,
    daysLeftFromToday,
  };
}
