#!/usr/bin/env node
/**
 * Zero-dependency CLI for @wondelai/pl-najem-terminy.
 * Runs directly on Node.js >= 22.18 (native TypeScript stripping) or Bun.
 */
import {
  calculateDepositReturn,
  calculatePrivateRentTax,
  calculateProceduralDeadline,
  calculateRentIncrease,
  decodeCaseSignature,
  findRegionRate,
  formatPlDate,
  formatPlDateFull,
  formatPln,
} from '../src/index.ts';

function parseFlags(args) {
  const flags = {};
  const positionals = [];
  for (let i = 0; i < args.length; i += 1) {
    const token = args[i];
    if (token.startsWith('--')) {
      const body = token.slice(2);
      const eq = body.indexOf('=');
      if (eq !== -1) {
        flags[body.slice(0, eq)] = body.slice(eq + 1);
      } else {
        const next = args[i + 1];
        if (next && !next.startsWith('--')) {
          flags[body] = next;
          i += 1;
        } else {
          flags[body] = 'true';
        }
      }
    } else {
      positionals.push(token);
    }
  }
  return { flags, positionals };
}

function printHelp() {
  console.log(`@wondelai/pl-najem-terminy — Polskie kalkulatory najmu (art. 8a, kaucja, ryczałt) i terminów KPC/KPA

Użycie:
  pl-najem-terminy czynsz --region warszawa --area 50 --current 3000 --new 3600 [--date 2026-12-01] [--months 12] [--json]
  pl-najem-terminy kaucja --paid 3000 --start-rent 2500 --current-rent 3500 [--vacate 2026-12-01] [--type zwykly|okazjonalny] [--json]
  pl-najem-terminy ryczalt --monthly 3500 [--months 12] [--joint] [--json]
  pl-najem-terminy termin --date 2026-12-10 --days 14 [--mode odebrane|awizo] [--json]
  pl-najem-terminy sygnatura "VI Nc-e 148201/26" [--json]

Wersja przeglądarkowa bez instalacji:
  - Kalkulator najmu i kaucji: https://czynszojad.pl/
  - Wyszukiwarka mieszkań:      https://mieszkania.ai/
  - Terminy sądowe i sygnatury: https://przyszlo.pl/
  - Pomoc przy umowach i pismach: https://mecenas.ai/`);
}

const [cmd, ...rest] = process.argv.slice(2);
const { flags, positionals } = parseFlags(rest);
const asJson = flags.json === 'true';

if (!cmd || cmd === '--help' || cmd === '-h' || cmd === 'help') {
  printHelp();
  process.exit(0);
}

if (cmd === 'czynsz') {
  const region = findRegionRate(flags.region ?? 'warszawa');
  const ratePerM2 = flags.rate ? Number(flags.rate) : (region?.ratePerM2 ?? 12_847.33);
  const result = calculateRentIncrease({
    areaM2: Number(flags.area ?? 50),
    ratePerM2,
    currentRent: Number(flags.current ?? 3000),
    newRent: Number(flags.new ?? 3500),
    noticeDateIso: flags.date ?? '2026-12-01',
    monthsSinceLastIncrease: Number(flags.months ?? 12),
  });
  if (asJson) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(`Próg 3% wartości odtworzeniowej: ${formatPln(result.monthly3PctThreshold)} / mies.`);
    console.log(`Przekracza próg 3%: ${result.exceeds3Pct ? `TAK (+${formatPln(result.exceedsMonthlyBy)})` : 'NIE'}`);
    console.log(`Najwcześniejsza data obowiązywania: ${formatPlDate(result.earliestEffectiveDateIso)}`);
    console.log(`Termin 2 mies. na pisemną reakcję (art. 8a ust. 5): ${formatPlDate(result.twoMonthActionDeadlineIso)}`);
  }
} else if (cmd === 'kaucja') {
  const result = calculateDepositReturn({
    paidDeposit: Number(flags.paid ?? 3000),
    rentAtStart: Number(flags['start-rent'] ?? 2500),
    currentRent: Number(flags['current-rent'] ?? 3500),
    vacateDateIso: flags.vacate ?? '2026-12-01',
    leaseType: flags.type === 'okazjonalny' ? 'okazjonalny' : 'zwykly',
  });
  if (asJson) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(`Zwaloryzowana kaucja do zwrotu: ${formatPln(result.indexedAmount)} (zysk: +${formatPln(result.indexationGain)})`);
    console.log(`Termin zwrotu (30 dni): ${formatPlDate(result.returnDeadlineIso)}`);
  }
} else if (cmd === 'ryczalt') {
  const result = calculatePrivateRentTax({
    monthlyRevenue: Number(flags.monthly ?? 3500),
    months: Number(flags.months ?? 12),
    jointSpouses: flags.joint === 'true',
  });
  if (asJson) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(`Przychód roczny: ${formatPln(result.annualRevenue)} (próg 8,5%: ${formatPln(result.thresholdPln)})`);
    console.log(`Ryczałt roczny: ${formatPln(result.annualTax)} (efektywnie ${result.effectiveRatePct}%)`);
  }
} else if (cmd === 'termin') {
  const result = calculateProceduralDeadline({
    mode: flags.mode === 'awizo' ? 'awizo' : 'odebrane',
    startDateIso: flags.date ?? '2026-12-10',
    termDays: Number(flags.days ?? 14),
  });
  if (asJson) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(`Ostatni dzień terminu: ${formatPlDateFull(result.finalDeadlineDateIso)} (${result.finalDeadlineDateIso})`);
    if (result.skippedDays.length > 0) {
      console.log(`Pominięte dni wolne: ${result.skippedDays.map((d) => `${d.dateIso} (${d.reason})`).join(', ')}`);
    }
  }
} else if (cmd === 'sygnatura') {
  const raw = positionals.join(' ');
  const result = decodeCaseSignature(raw);
  if (asJson) {
    console.log(JSON.stringify(result, null, 2));
  } else if (!result.matched || !result.repertorium) {
    console.log(`Nie rozpoznano sygnatury: ${raw}`);
    process.exit(1);
  } else {
    console.log(`${result.repertorium.code} — ${result.repertorium.category}`);
    console.log(`Sąd / organ: ${result.repertorium.courtType}`);
    console.log(`Typowy termin: ${result.repertorium.typicalTermLabel}`);
  }
} else {
  console.error(`Nieznana komenda: ${cmd}`);
  printHelp();
  process.exit(1);
}
