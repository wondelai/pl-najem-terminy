/**
 * Czysty silnik obliczeniowy dla czynszojad.pl:
 * 1. Podwyżka czynszu i próg 3% wartości odtworzeniowej (art. 8a i art. 9 ust. 1b
 *    ustawy z dnia 21 czerwca 2001 r. o ochronie praw lokatorów).
 * 2. Zwrot i waloryzacja kaucji mieszkaniowej (art. 6 ust. 3–4 tej ustawy).
 * 3. Ryczałt od najmu prywatnego (8,5% / 12,5%, limit 100 000 zł / 200 000 zł).
 */

export interface RegionRate {
  id: string;
  label: string;
  ratePerM2: number;
  period: string;
  source: string;
}

/**
 * Oficjalne wskaźniki przeliczeniowe kosztu odtworzenia 1 m² powierzchni użytkowej
 * budynków mieszkalnych na okres 1 października 2026 r. – 31 marca 2027 r.
 */
export const WSKAZNIKI_ODTWORZENIOWE: ReadonlyArray<RegionRate> = [
  {
    id: 'warszawa',
    label: 'm.st. Warszawa',
    ratePerM2: 12_847.33,
    period: '1.10.2026 – 31.03.2027',
    source: 'Dz. Urz. Woj. Maz. 2026 poz. 9325',
  },
  {
    id: 'mazowieckie',
    label: 'Woj. mazowieckie (poza Warszawą)',
    ratePerM2: 8278.7,
    period: '1.10.2026 – 31.03.2027',
    source: 'Dz. Urz. Woj. Maz. 2026 poz. 9325',
  },
  {
    id: 'wroclaw',
    label: 'Wrocław',
    ratePerM2: 10_714,
    period: '1.10.2026 – 31.03.2027',
    source: 'Obwieszczenie Wojewody Dolnośląskiego',
  },
  {
    id: 'dolnoslaskie',
    label: 'Woj. dolnośląskie (poza Wrocławiem)',
    ratePerM2: 7777,
    period: '1.10.2026 – 31.03.2027',
    source: 'Obwieszczenie Wojewody Dolnośląskiego',
  },
  {
    id: 'poznan',
    label: 'Poznań',
    ratePerM2: 10_589,
    period: '1.10.2026 – 31.03.2027',
    source: 'Obwieszczenie Wojewody Wielkopolskiego',
  },
  {
    id: 'wielkopolskie',
    label: 'Woj. wielkopolskie (poza Poznaniem)',
    ratePerM2: 7029,
    period: '1.10.2026 – 31.03.2027',
    source: 'Obwieszczenie Wojewody Wielkopolskiego',
  },
  {
    id: 'krakow',
    label: 'Kraków',
    ratePerM2: 10_024,
    period: '1.10.2026 – 31.03.2027',
    source: 'Obwieszczenie Wojewody Małopolskiego',
  },
  {
    id: 'malopolskie',
    label: 'Woj. małopolskie (poza Krakowem)',
    ratePerM2: 7213,
    period: '1.10.2026 – 31.03.2027',
    source: 'Obwieszczenie Wojewody Małopolskiego',
  },
  {
    id: 'gdansk',
    label: 'Gdańsk / Trójmiasto',
    ratePerM2: 9704,
    period: '1.10.2026 – 31.03.2027',
    source: 'Obwieszczenie Wojewody Pomorskiego',
  },
  {
    id: 'pomorskie',
    label: 'Woj. pomorskie (poza Gdańskiem)',
    ratePerM2: 8138,
    period: '1.10.2026 – 31.03.2027',
    source: 'Obwieszczenie Wojewody Pomorskiego',
  },
  {
    id: 'katowice',
    label: 'Katowice',
    ratePerM2: 8059,
    period: '1.10.2026 – 31.03.2027',
    source: 'Obwieszczenie Wojewody Śląskiego',
  },
  {
    id: 'slaskie',
    label: 'Woj. śląskie (poza Katowicami)',
    ratePerM2: 7440,
    period: '1.10.2026 – 31.03.2027',
    source: 'Obwieszczenie Wojewody Śląskiego',
  },
  {
    id: 'lodz',
    label: 'Łódź',
    ratePerM2: 7250,
    period: '1.10.2026 – 31.03.2027',
    source: 'Obwieszczenie Wojewody Łódzkiego',
  },
  {
    id: 'lodzkie',
    label: 'Woj. łódzkie (poza Łodzią)',
    ratePerM2: 6100,
    period: '1.10.2026 – 31.03.2027',
    source: 'Obwieszczenie Wojewody Łódzkiego',
  },
];

export function findRegionRate(id: string | null | undefined): RegionRate | undefined {
  if (!id) { return undefined; }
  return WSKAZNIKI_ODTWORZENIOWE.find((item) => item.id === id);
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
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

export function addMonthsUtc(date: Date, months: number): Date {
  const targetYear = date.getUTCFullYear();
  const targetMonth = date.getUTCMonth() + months;
  const origDay = date.getUTCDate();
  const lastDayOfTarget = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  return new Date(Date.UTC(targetYear, targetMonth, Math.min(origDay, lastDayOfTarget)));
}

export interface RentIncreaseInput {
  areaM2: number;
  ratePerM2: number;
  currentRent: number;
  newRent: number;
  noticeDateIso: string;
  monthsSinceLastIncrease: number;
}

export interface RentIncreaseResult {
  replacementValue: number;
  annual3PctLimit: number;
  monthly3PctThreshold: number;
  monthlyDelta: number;
  annualDelta: number;
  increasePct: number;
  newRentShareOfReplacementPct: number;
  exceeds3Pct: boolean;
  exceedsMonthlyBy: number;
  sixMonthRuleMet: boolean;
  noticeDateIso: string;
  /** Koniec 3-miesięcznego okresu wypowiedzenia (na koniec miesiąca kalendarzowego, art. 8a ust. 2). */
  noticeEndDateIso: string;
  /** Najwcześniejszy dzień obowiązywania nowej stawki czynszu (1. dzień kolejnego miesiąca). */
  earliestEffectiveDateIso: string;
  /** 2 miesiące od doręczenia wypowiedzenia na pisemną odmowę lub pozew do sądu (art. 8a ust. 5). */
  twoMonthActionDeadlineIso: string;
}

/**
 * Oblicza próg 3% wartości odtworzeniowej (art. 8a), częstotliwość 6 miesięcy (art. 9 ust. 1b)
 * oraz ustawowy 3-miesięczny termin wypowiedzenia wysokości czynszu na koniec miesiąca kalendarzowego.
 */
export function calculateRentIncrease(input: RentIncreaseInput): RentIncreaseResult {
  const areaM2 = Math.max(1, input.areaM2);
  const ratePerM2 = Math.max(100, input.ratePerM2);
  const currentRent = Math.max(1, input.currentRent);
  const newRent = Math.max(1, input.newRent);
  const noticeDate = parseIsoDate(input.noticeDateIso) ?? new Date(Date.UTC(2026, 11, 1));

  const replacementValue = round2(areaM2 * ratePerM2);
  const annual3PctLimit = round2(replacementValue * 0.03);
  const monthly3PctThreshold = round2(annual3PctLimit / 12);

  const monthlyDelta = round2(newRent - currentRent);
  const annualDelta = round2(monthlyDelta * 12);
  const increasePct = round2((monthlyDelta / currentRent) * 100);
  const newRentShareOfReplacementPct = round2(((newRent * 12) / replacementValue) * 100);
  const exceeds3Pct = newRent > monthly3PctThreshold;
  const exceedsMonthlyBy = exceeds3Pct ? round2(newRent - monthly3PctThreshold) : 0;
  const sixMonthRuleMet = input.monthsSinceLastIncrease >= 6;

  // Art. 8a ust. 2: wypowiedzenie wynosi 3 miesiące na koniec miesiąca kalendarzowego.
  // Jeśli doręczono w trakcie miesiąca M (np. 5 grudnia 2026), pełne 3 miesiące biegną przez
  // styczeń, luty, marzec 2027 (koniec: 31 marca 2027), nowa stawka wchodzi od 1 kwietnia 2027.
  const noticeEndDate = new Date(
    Date.UTC(noticeDate.getUTCFullYear(), noticeDate.getUTCMonth() + 4, 0),
  );
  const earliestEffectiveDate = new Date(
    Date.UTC(noticeDate.getUTCFullYear(), noticeDate.getUTCMonth() + 4, 1),
  );
  const twoMonthActionDeadline = addMonthsUtc(noticeDate, 2);

  return {
    replacementValue,
    annual3PctLimit,
    monthly3PctThreshold,
    monthlyDelta,
    annualDelta,
    increasePct,
    newRentShareOfReplacementPct,
    exceeds3Pct,
    exceedsMonthlyBy,
    sixMonthRuleMet,
    noticeDateIso: formatIsoDate(noticeDate),
    noticeEndDateIso: formatIsoDate(noticeEndDate),
    earliestEffectiveDateIso: formatIsoDate(earliestEffectiveDate),
    twoMonthActionDeadlineIso: formatIsoDate(twoMonthActionDeadline),
  };
}

export interface DepositReturnInput {
  paidDeposit: number;
  rentAtStart: number;
  currentRent: number;
  vacateDateIso: string;
  leaseType: 'zwykly' | 'okazjonalny';
}

export interface DepositReturnResult {
  rentMultiple: number;
  indexedAmount: number;
  indexationGain: number;
  wasFlooredAtPaid: boolean;
  returnDeadlineIso: string;
  maxStatutoryMultiple: number;
  exceededInitialCap: boolean;
}

/**
 * Waloryzacja kaucji mieszkaniowej wg art. 6 ust. 3–4 ustawy o ochronie praw lokatorów:
 * iloczyn aktualnego czynszu i krotności czynszu przyjętej przy wpłacie kaucji,
 * nie mniej niż kwota nominalnie wpłacona; zwrot w terminie 30 dni od opróżnienia lokalu.
 */
export function calculateDepositReturn(input: DepositReturnInput): DepositReturnResult {
  const paidDeposit = Math.max(0, input.paidDeposit);
  const rentAtStart = Math.max(1, input.rentAtStart);
  const currentRent = Math.max(1, input.currentRent);
  const vacateDate = parseIsoDate(input.vacateDateIso) ?? new Date(Date.UTC(2026, 11, 1));

  const rentMultiple = round2(paidDeposit / rentAtStart);
  const rawIndexed = round2((paidDeposit / rentAtStart) * currentRent);
  const wasFlooredAtPaid = rawIndexed < paidDeposit;
  const indexedAmount = Math.max(paidDeposit, rawIndexed);
  const indexationGain = round2(indexedAmount - paidDeposit);
  const returnDeadline = addDaysUtc(vacateDate, 30);
  const maxStatutoryMultiple = input.leaseType === 'okazjonalny' ? 6 : 12;
  const exceededInitialCap = paidDeposit > rentAtStart * maxStatutoryMultiple;

  return {
    rentMultiple,
    indexedAmount,
    indexationGain,
    wasFlooredAtPaid,
    returnDeadlineIso: formatIsoDate(returnDeadline),
    maxStatutoryMultiple,
    exceededInitialCap,
  };
}

export interface PrivateRentTaxInput {
  monthlyRevenue: number;
  months: number;
  jointSpouses: boolean;
}

export interface PrivateRentTaxResult {
  annualRevenue: number;
  thresholdPln: number;
  base85: number;
  excess125: number;
  taxAt85: number;
  taxAt125: number;
  annualTax: number;
  averageMonthlyTax: number;
  effectiveRatePct: number;
  netAnnualAfterTax: number;
}

/**
 * Ryczałt od przychodów ewidencjonowanych z najmu prywatnego:
 * 8,5% do 100 000 zł (lub 200 000 zł dla małżonków ze wspólnością majątkową),
 * 12,5% od nadwyżki ponad limit.
 */
export function calculatePrivateRentTax(input: PrivateRentTaxInput): PrivateRentTaxResult {
  const monthlyRevenue = Math.max(0, input.monthlyRevenue);
  const months = Math.min(12, Math.max(1, Math.round(input.months)));
  const thresholdPln = input.jointSpouses ? 200_000 : 100_000;

  const annualRevenue = round2(monthlyRevenue * months);
  const base85 = Math.min(annualRevenue, thresholdPln);
  const excess125 = Math.max(0, round2(annualRevenue - thresholdPln));
  const taxAt85 = round2(base85 * 0.085);
  const taxAt125 = round2(excess125 * 0.125);
  const annualTax = round2(taxAt85 + taxAt125);
  const averageMonthlyTax = round2(annualTax / months);
  const effectiveRatePct = annualRevenue > 0 ? round2((annualTax / annualRevenue) * 100) : 0;
  const netAnnualAfterTax = round2(annualRevenue - annualTax);

  return {
    annualRevenue,
    thresholdPln,
    base85,
    excess125,
    taxAt85,
    taxAt125,
    annualTax,
    averageMonthlyTax,
    effectiveRatePct,
    netAnnualAfterTax,
  };
}

export function formatPln(amount: number): string {
  const fixed = amount.toFixed(2);
  const [wholePart = '0', decPart = '00'] = fixed.split('.');
  const negative = wholePart.startsWith('-');
  const digits = negative ? wholePart.slice(1) : wholePart;
  const grouped = digits.replaceAll(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  const sign = negative ? '−' : '';
  return `${sign}${grouped},${decPart}\u00A0zł`;
}

export function formatPlDate(iso: string): string {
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
  const monthName = months[date.getUTCMonth()] ?? '';
  return `${date.getUTCDate()} ${monthName} ${date.getUTCFullYear()} r.`;
}
