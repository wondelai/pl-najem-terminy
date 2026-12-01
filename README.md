# `@wondelai/pl-najem-terminy`

Zero-dependency TypeScript library and CLI implementing statutory **Polish residential lease rules** (*ustawa z dnia 21 czerwca 2001 r. o ochronie praw lokatorów*) and **Polish court / administrative procedural deadlines** (`KPC`, `KPA`, `art. 115 KC`, double *awizo* `7+7`, statutory holidays including **Wigilia 24 grudnia** from 2025+, and Polish court/bailiff case signature decoding).

Runs natively on **Bun** and **Node.js ≥ 22.18** with zero runtime dependencies.

> **Wolisz gotowy kalkulator w przeglądarce bez instalacji? / Prefer a zero-install browser calculator?**
> Te same wyliczenia działają na żywo w przeglądarce:
> - **Podwyżka czynszu (art. 8a), waloryzacja kaucji (art. 6 ust. 3–4) i ryczałt najmu (8,5%/12,5%):** [czynszojad.pl](https://czynszojad.pl/) · [Waloryzacja kaucji](https://czynszojad.pl/kaucja) · [Ryczałt od najmu](https://czynszojad.pl/ryczalt)
> - **Wyszukiwarka i analiza ogłoszeń mieszkaniowych w Polsce:** [mieszkania.ai](https://mieszkania.ai/)
> - **Kalkulator terminów sądowych/urzędowych (KPC/KPA/awizo) i dekoder sygnatur akt:** [przyszlo.pl](https://przyszlo.pl/) · [Dekoder sygnatur](https://przyszlo.pl/sygnatura)
> - **Wyjaśnienie pisma z sądu, ZUS lub zapisów umowy najmu przed konsultacją ze specjalistą:** [mecenas.ai](https://mecenas.ai/) · [Rozmowa w czat.ai/postaci/mecenas.ai](https://czat.ai/postaci/mecenas.ai)

---

## Możliwości / Features

1. **Podwyżka czynszu — próg 3% wartości odtworzeniowej (`art. 8a` i `art. 9 ust. 1b`):**
   - Zawiera 14 oficjalnych wskaźników przeliczeniowych kosztu odtworzenia 1 m² ogłoszonych przez wojewodów na okres `1.10.2026 – 31.03.2027` (m.in. m.st. Warszawa `12 847,33 zł/m²`, Wrocław `10 714 zł/m²`, Poznań `10 589 zł/m²`, Kraków `10 024 zł/m²`, Gdańsk `9 704 zł/m²`).
   - Wylicza 3-miesięczny termin wypowiedzenia wysokości czynszu na koniec miesiąca kalendarzowego (`art. 8a ust. 2`) oraz 2-miesięczny termin na pisemną reakcję lokatora (`art. 8a ust. 5`).
2. **Waloryzacja i zwrot kaucji mieszkaniowej (`art. 6 ust. 3–4`):**
   - Oblicza ustawową kwotę zwrotu `max(kaucjaWpłacona, (kaucjaWpłacona / czynszPoczątkowy) × czynszAktualny)` oraz ustawowy termin 30 dni od opróżnienia lokalu.
3. **Ryczałt od najmu prywatnego (`8,5%` / `12,5%`):**
   - Obsługuje próg `100 000 zł` oraz podwojony próg `200 000 zł` dla małżonków z oświadczeniem o opodatkowaniu całości przez jednego małżonka.
4. **Kalkulator terminów procesowych i administracyjnych (`KPC / KPA / art. 115 KC`):**
   - Algorytm daty Wielkanocy (Meeus/Jones/Butcher) + pełny kalendarz polskich dni ustawowo wolnych od pracy, w tym **Wigilia 24 grudnia** (ustawowo wolna od 2025 r., *ustawa z 6.12.2024 r.*).
   - Przesunięcie końca terminu z soboty, niedzieli i święta na najbliższy dzień roboczy oraz wyliczenie fikcji doręczenia podwójnego awiza (`7 + 7` dni).
5. **Dekoder 16 polskich repertoriów sygnatur akt (`Nc-e`, `Nc`, `C`, `Ns`, `GC`, `GNc`, `U`, `P`, `RC`, `K`, `W`, `Km`, `Kmp`, `GKm`, `Kw`, `GU`):**
   - Rozpoznaje wydział, rodzaj sprawy (e-sąd Lublin, komornik, ZUS, prawo pracy, księgi wieczyste) oraz typowy termin reakcji.

---

## Użycie CLI / CLI Usage

```bash
# 1. Sprawdź podwyżkę czynszu w Warszawie (50 m², 3000 -> 3600 zł)
node bin/pl-najem-terminy.mjs czynsz --region warszawa --area 50 --current 3000 --new 3600 --date 2026-12-05

# 2. Policz waloryzację kaucji wg art. 6 ust. 3-4
node bin/pl-najem-terminy.mjs kaucja --paid 3000 --start-rent 2500 --current-rent 3500 --vacate 2026-12-01

# 3. Policz ryczałt od najmu prywatnego (12 mies. × 10 000 zł, osobno lub z małżonkiem)
node bin/pl-najem-terminy.mjs ryczalt --monthly 10000 --months 12 --joint

# 4. Wyznacz koniec 14-dniowego terminu od 2026-12-10 (uwzględnia Wigilię 24.12 i Boże Narodzenie)
node bin/pl-najem-terminy.mjs termin --date 2026-12-10 --days 14

# 5. Rozkoduj sygnaturę z e-sądu lub pisma komorniczego (opcja --json dla integracji)
node bin/pl-najem-terminy.mjs sygnatura "VI Nc-e 148201/26" --json
```

---

## Użycie jako biblioteka TypeScript / Programmatic API

```ts
import {
  calculateDepositReturn,
  calculatePrivateRentTax,
  calculateProceduralDeadline,
  calculateRentIncrease,
  decodeCaseSignature,
  findRegionRate,
} from '@wondelai/pl-najem-terminy';

const warsaw = findRegionRate('warszawa')!;
const increase = calculateRentIncrease({
  areaM2: 50,
  ratePerM2: warsaw.ratePerM2,
  currentRent: 3000,
  newRent: 3600,
  noticeDateIso: '2026-12-05',
  monthsSinceLastIncrease: 12,
});

const deadline = calculateProceduralDeadline({
  mode: 'odebrane',
  startDateIso: '2026-12-10',
  termDays: 14,
});
// deadline.finalDeadlineDateIso === '2026-12-28'

const sig = decodeCaseSignature('VI Nc-e 148201/26');
// sig.repertorium?.code === 'Nc-e'
```

---

## Zastrzeżenie informacyjne / Disclaimer

Biblioteka i kalkulatory służą wyłącznie celom informacyjnym i edukacyjnym — nie zastępują indywidualnej konsultacji z prawnikiem ani doradcą podatkowym. Przy spornych terminach lub sprawach sądowych skonsultuj dokumenty ze specjalistą.

---

## Licencja / License

MIT © [Wondel.ai sp. z o.o.](https://wondel.ai/pl)
