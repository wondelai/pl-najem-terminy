import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'bun:test';
import {
  calculateDepositReturn,
  calculatePrivateRentTax,
  calculateProceduralDeadline,
  calculateRentIncrease,
  decodeCaseSignature,
  findRegionRate,
  getPolishHolidays,
} from '../src/index.ts';

describe('@wondelai/pl-najem-terminy', () => {
  it('computes Warsaw Q4 2026 art. 8a 3% replacement value threshold and notice dates', () => {
    const warsaw = findRegionRate('warszawa');
    expect(warsaw?.ratePerM2).toBe(12_847.33);

    const res = calculateRentIncrease({
      areaM2: 50,
      ratePerM2: warsaw?.ratePerM2 ?? 12_847.33,
      currentRent: 3000,
      newRent: 3600,
      noticeDateIso: '2026-12-05',
      monthsSinceLastIncrease: 12,
    });
    expect(res.monthly3PctThreshold).toBe(1605.92);
    expect(res.exceeds3Pct).toBe(true);
    expect(res.earliestEffectiveDateIso).toBe('2027-04-01');
    expect(res.twoMonthActionDeadlineIso).toBe('2027-02-05');
  });

  it('computes art. 6 ust. 3-4 statutory rental deposit indexation and 30-day return deadline', () => {
    const res = calculateDepositReturn({
      paidDeposit: 3000,
      rentAtStart: 2500,
      currentRent: 3500,
      vacateDateIso: '2026-12-01',
      leaseType: 'zwykly',
    });
    expect(res.indexedAmount).toBe(4200);
    expect(res.indexationGain).toBe(1200);
    expect(res.returnDeadlineIso).toBe('2026-12-31');
  });

  it('computes 8.5%/12.5% private rental ryczałt with 100k/200k thresholds', () => {
    const single = calculatePrivateRentTax({ monthlyRevenue: 10_000, months: 12, jointSpouses: false });
    expect(single.annualTax).toBe(11_000);
    const joint = calculatePrivateRentTax({ monthlyRevenue: 10_000, months: 12, jointSpouses: true });
    expect(joint.annualTax).toBe(10_200);
  });

  it('shifts procedural deadlines across statutory Wigilia (24 Dec) and Christmas holidays', () => {
    const holidays2026 = getPolishHolidays(2026);
    expect(holidays2026.has('2026-12-24')).toBe(true);

    const res = calculateProceduralDeadline({
      mode: 'odebrane',
      startDateIso: '2026-12-10',
      termDays: 14,
    });
    expect(res.rawEndDateIso).toBe('2026-12-24');
    expect(res.finalDeadlineDateIso).toBe('2026-12-28');
    expect(res.skippedDays.length).toBe(4);
  });

  it('decodes Polish e-court (Nc-e) and bailiff (Km) case signatures', () => {
    const epu = decodeCaseSignature('VI Nc-e 148201/26');
    expect(epu.matched).toBe(true);
    expect(epu.division).toBe('VI');
    expect(epu.repertorium?.code).toBe('Nc-e');
    expect(epu.repertorium?.typicalTermDays).toBe(14);
  });

  it('runs the zero-dependency CLI in JSON mode', () => {
    const out = execFileSync(process.execPath, ['bin/pl-najem-terminy.mjs', 'termin', '--date', '2026-12-10', '--days', '14', '--json'], {
      cwd: `${import.meta.dir}/..`,
      encoding: 'utf8',
    });
    const parsed = JSON.parse(out) as { finalDeadlineDateIso: string };
    expect(parsed.finalDeadlineDateIso).toBe('2026-12-28');
  });
});
