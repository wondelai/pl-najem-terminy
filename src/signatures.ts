/**
 * Dekoder sygnatur akt sądowych, e-sądu (EPU) i komorniczych w Polsce (przyszlo.pl).
 */

export interface RepertoriumSpec {
  code: string;
  category: string;
  courtType: string;
  summary: string;
  typicalTermDays: number | null;
  typicalTermLabel: string;
  checklist: Array<string>;
}

export const REPERTORIA: ReadonlyArray<RepertoriumSpec> = [
  {
    code: 'Nc-e',
    category: 'Elektroniczne Postępowanie Upominawcze (e-sąd w Lublinie)',
    courtType: 'Sąd Rejonowy Lublin-Zachód w Lublinie — VI Wydział Cywilny',
    summary:
      'Sprawa o zapłatę prowadzona elektronicznie. Zwykle doręczany jest nakaz zapłaty w postępowaniu upominawczym.',
    typicalTermDays: 14,
    typicalTermLabel: 'Zwykle 14 dni od doręczenia na wniesienie sprzeciwu (skuteczny sprzeciw uchyla nakaz w całości).',
    checklist: [
      'Sprawdź datę odbioru przesyłki na kopercie lub w śledzeniu Poczty Polskiej.',
      'Porównaj kwotę główną, odsetki oraz czy roszczenie nie jest przedawnione.',
      'Zwróć uwagę, czy sprzeciw składasz w formie papierowej (na adres e-sądu w Lublinie) czy elektronicznej.',
    ],
  },
  {
    code: 'Nc',
    category: 'Postępowanie nakazowe lub upominawcze (cywilne)',
    courtType: 'Wydział Cywilny sądu rejonowego lub okręgowego',
    summary: 'Sprawa o zapłatę (np. dług, faktura, pożyczka, czynsz) rozpoznawana na posiedzeniu niejawnym.',
    typicalTermDays: 14,
    typicalTermLabel: 'Zwykle 14 dni od doręczenia na sprzeciw (postępowanie upominawcze) lub zarzuty (nakazowe).',
    checklist: [
      'Sprawdź w nagłówku pisma, czy to nakaz w postępowaniu upominawczym (sprzeciw bez opłaty) czy nakazowym (zarzuty).',
      'Przeczytaj pouczenie na końcu nakazu — dokładnie wskazuje termin i sąd.',
      'Zachowaj kopertę z datownikiem pocztowym jako dowód daty doręczenia.',
    ],
  },
  {
    code: 'C',
    category: 'Sprawa cywilna procesowa',
    courtType: 'Wydział Cywilny sądu rejonowego lub okręgowego',
    summary: 'Pozew cywilny (np. spór o zapłatę, odszkodowanie, umowę, najem, rozwód w sądzie okręgowym).',
    typicalTermDays: 14,
    typicalTermLabel: 'Termin na odpowiedź na pozew wyznacza przewodniczący w zarządzeniu (nie krótszy niż 14 dni).',
    checklist: [
      'Przeczytaj zarządzenie sędziego załączone do pozwu — tam jest dokładny termin na odpowiedź.',
      'Sprawdź, czy sąd wyznaczył już termin rozprawy lub posiedzenia przygotowawczego.',
      'Zbierz dowody i dokumenty potwierdzające Twoje stanowisko przed upływem terminu.',
    ],
  },
  {
    code: 'Ns',
    category: 'Sprawa cywilna nieprocesowa',
    courtType: 'Wydział Cywilny sądu rejonowego',
    summary: 'Sprawy bez pozwu: m.in. stwierdzenie nabycia spadku, dział spadku, zniesienie współwłasności, zasiedzenie.',
    typicalTermDays: 14,
    typicalTermLabel: 'Sprawdź w piśmie termin na zajęcie stanowiska lub datę posiedzenia; apelacja wynosi 14 dni od doręczenia uzasadnienia.',
    checklist: [
      'Sprawdź, czy jesteś wnioskodawcą czy uczestnikiem postępowania.',
      'Zweryfikuj krąg uczestników oraz datę wyznaczonego posiedzenia.',
      'Przy sprawach spadkowych zwróć uwagę na 6-miesięczny termin na oświadczenie o odrzuceniu spadku.',
    ],
  },
  {
    code: 'GC',
    category: 'Sprawa gospodarcza procesowa (B2B)',
    courtType: 'Wydział Gospodarczy sądu rejonowego lub okręgowego',
    summary: 'Spór między przedsiębiorcami z tytułu umów handlowych, niezapłaconych faktur, kar umownych lub robót.',
    typicalTermDays: 14,
    typicalTermLabel: 'W postępowaniu gospodarczym obowiązuje ścisła prekluzja — wszystkie twierdzenia i dowody podaj w pierwszej odpowiedzi na pozew.',
    checklist: [
      'Sprawdź termin na odpowiedź na pozew w zarządzeniu przewodniczącego.',
      'Dołącz komplet faktur, umów i korespondencji — późniejsze dowody mogą zostać pominięte.',
      'Zweryfikuj status drugiej spółki w KRS (np. czy nie ogłoszono upadłości lub restrukturyzacji).',
    ],
  },
  {
    code: 'GNc',
    category: 'Nakaz zapłaty w sprawie gospodarczej (B2B)',
    courtType: 'Wydział Gospodarczy sądu rejonowego lub okręgowego',
    summary: 'Nakaz zapłaty wydany na podstawie pozwu przedsiębiorcy (np. nieopłacona faktura B2B).',
    typicalTermDays: 14,
    typicalTermLabel: 'Zwykle 14 dni od doręczenia na sprzeciw lub zarzuty z powołaniem wszystkich dowodów.',
    checklist: [
      'Sprawdź rodzaj nakazu (upominawczy vs nakazowy) i wysokość ewentualnej opłaty sądowej.',
      'Powołaj wszystkie zarzuty (np. potrącenie, wadliwe wykonanie, przedawnienie) w pierwszym piśmie.',
    ],
  },
  {
    code: 'U',
    category: 'Ubezpieczenia społeczne (sprawy ZUS / KRUS)',
    courtType: 'Wydział Pracy i Ubezpieczeń Społecznych',
    summary: 'Odwołanie od decyzji ZUS (zasiłek chorobowy, emerytura, renta, podleganie ubezpieczeniom, składki).',
    typicalTermDays: 30,
    typicalTermLabel: 'Odwołanie od decyzji ZUS składa się co do zasady w terminie 1 miesiąca za pośrednictwem oddziału ZUS.',
    checklist: [
      'Sprawdź numer i datę zaskarżonej decyzji ZUS oraz pouczenie o sposobie wniesienia odwołania.',
      'Przygotuj dokumentację medyczną lub płatniczą potwierdzającą Twoje racje.',
    ],
  },
  {
    code: 'P',
    category: 'Sprawa z zakresu prawa pracy',
    courtType: 'Wydział Pracy sądu rejonowego lub okręgowego',
    summary: 'Spór pracowniczy (wypowiedzenie umowy, dyscyplinarka, wynagrodzenie, nadgodziny, mobbing).',
    typicalTermDays: 21,
    typicalTermLabel: 'Odwołanie od wypowiedzenia lub rozwiązania umowy o pracę składa się w terminie 21 dni od doręczenia pisma.',
    checklist: [
      'Zwróć szczególną uwagę na nieprzekraczalny termin 21 dni od doręczenia wypowiedzenia.',
      'Sprawdź, czy roszczenie mieści się w właściwości sądu pracy wskazanego w pouczeniu.',
    ],
  },
  {
    code: 'RC',
    category: 'Sprawa rodzinna procesowa (alimenty, ustalenie ojcostwa)',
    courtType: 'Wydział Rodzinny i Nieletnich sądu rejonowego',
    summary: 'Pozwy w sprawach rodzinnych, najczęściej o alimenty, podwyższenie lub obniżenie alimentów.',
    typicalTermDays: 14,
    typicalTermLabel: 'Sprawdź w wezwaniu termin na złożenie odpowiedzi na pozew oraz dokumenty o dochodach i kosztach utrzymania.',
    checklist: [
      'Przygotuj zestawienie miesięcznych kosztów utrzymania i zaświadczenia o zarobkach.',
      'Zwróć uwagę, czy sąd udzielił już zabezpieczenia alimentów (zażalenie ma zwykle 7 dni).',
    ],
  },
  {
    code: 'K',
    category: 'Sprawa karna',
    courtType: 'Wydział Karny sądu rejonowego lub okręgowego',
    summary: 'Postępowanie karne (akt oskarżenia, wyrok nakazowy, wezwanie na rozprawę).',
    typicalTermDays: 7,
    typicalTermLabel: 'Sprzeciw od wyroku nakazowego w sprawie karnej wynosi tylko 7 dni od doręczenia; wniosek o uzasadnienie wyroku — 7 dni.',
    checklist: [
      'Jeśli pismo to wyrok nakazowy, termin na sprzeciw to zaledwie 7 dni — nie zwlekaj.',
      'Sprawdź swoją rolę w sprawie (oskarżony, pokrzywdzony, świadek) i obowiązek stawiennictwa.',
    ],
  },
  {
    code: 'W',
    category: 'Sprawa o wykroczenie',
    courtType: 'Wydział Karny (sekcja wykroczeń) sądu rejonowego',
    summary: 'Wniosek o ukaranie lub wyrok nakazowy w sprawie o wykroczenie (np. mandat drogowy, zakłócanie ciszy).',
    typicalTermDays: 7,
    typicalTermLabel: 'Sprzeciw od wyroku nakazowego w sprawie o wykroczenie wynosi 7 dni od doręczenia.',
    checklist: [
      'Sprawdź datę doręczenia wyroku nakazowego — masz 7 dni na wniesienie sprzeciwu.',
      'W sprzeciwie nie trzeba podawać obszernego uzasadnienia, ale sprawa trafi na normalną rozprawę.',
    ],
  },
  {
    code: 'Km',
    category: 'Egzekucja komornicza (świadczenia pieniężne)',
    courtType: 'Komornik Sądowy przy sądzie rejonowym',
    summary: 'Zawiadomienie o wszczęciu egzekucji, zajęcie rachunku bankowego lub wynagrodzenia na podstawie tytułu wykonawczego.',
    typicalTermDays: 7,
    typicalTermLabel: 'Skarga na czynności komornika wynosi 7 dni. Jeśli nie znasz wcześniejszego wyroku lub nakazu, sprawdź jego sygnaturę!',
    checklist: [
      'Odszukaj w piśmie sygnaturę tytułu wykonawczego (np. VI Nc-e ...) i sprawdź, czy wyrok był wysłany na Twój właściwy adres.',
      'Sprawdź kwotę wolną od zajęcia na koncie bankowym i przy wynagrodzeniu.',
      'Jeśli nakaz z e-sądu trafił na stary adres, rozważ wniosek o ponowne doręczenie i sprzeciw.',
    ],
  },
  {
    code: 'Kmp',
    category: 'Egzekucja komornicza — alimenty',
    courtType: 'Komornik Sądowy przy sądzie rejonowym',
    summary: 'Postępowanie egzekucyjne dotyczące świadczeń alimentacyjnych.',
    typicalTermDays: 7,
    typicalTermLabel: 'Skarga na czynności komornika wynosi 7 dni od dokonania czynności lub zawiadomienia.',
    checklist: [
      'Sprawdź zestawienie zaległości i porównaj z własnymi potwierdzeniami przelewów.',
      'Pamiętaj, że przy egzekucji alimentów nie obowiązuje standardowa kwota wolna na rachunku bankowym.',
    ],
  },
  {
    code: 'GKm',
    category: 'Egzekucja komornicza w sprawach gospodarczych (B2B)',
    courtType: 'Komornik Sądowy przy sądzie rejonowym',
    summary: 'Egzekucja należności zasądzonych przez wydział gospodarczy między firmami.',
    typicalTermDays: 7,
    typicalTermLabel: 'Skarga na czynności komornika wynosi 7 dni od zawiadomienia.',
    checklist: [
      'Zweryfikuj tytuł wykonawczy wskazany w zawiadomieniu o wszczęciu egzekucji.',
      'Sprawdź poprawność wyliczenia kosztów egzekucyjnych i odsetek.',
    ],
  },
  {
    code: 'Kw',
    category: 'Postępowanie wieczystoksięgowe',
    courtType: 'Wydział Ksiąg Wieczystych sądu rejonowego',
    summary: 'Zawiadomienie o wpisie w księdze wieczystej (hipoteka, własność, służebność, ostrzeżenie).',
    typicalTermDays: 7,
    typicalTermLabel: 'Skarga na orzeczenie referendarza sądowego wynosi 7 dni od doręczenia zawiadomienia o wpisie.',
    checklist: [
      'Porównaj treść wpisu z aktem notarialnym lub wnioskiem złożonym w sądzie.',
      'Zwróć uwagę, kto wydał wpis (referendarz sądowy → skarga 7 dni; sędzia → apelacja 14 dni).',
    ],
  },
  {
    code: 'GU',
    category: 'Postępowanie upadłościowe (w tym upadłość konsumencka)',
    courtType: 'Wydział Gospodarczy ds. upadłościowych i restrukturyzacyjnych',
    summary: 'Sprawa o ogłoszenie upadłości (konsumenckiej lub przedsiębiorcy) w systemie KRZ.',
    typicalTermDays: 7,
    typicalTermLabel: 'Zażalenie w postępowaniu upadłościowym wynosi zwykle 7 dni od doręczenia postanowienia lub obwieszczenia w KRZ.',
    checklist: [
      'Sprawdź, czy pisma w Twojej sprawie doręczane są wyłącznie przez Krajowy Rejestr Zadłużonych (KRZ).',
      'Zwróć uwagę na terminy wezwań do uzupełnienia braków formalnych wniosku.',
    ],
  },
];

export interface DecodedSignature {
  raw: string;
  matched: boolean;
  division: string | null;
  repertorium: RepertoriumSpec | null;
  caseNumber: string | null;
  year: string | null;
}

const CODE_INDEX = new Map<string, RepertoriumSpec>(
  REPERTORIA.map((spec) => [spec.code.toLowerCase(), spec]),
);

/**
 * Parsuje typowe polskie sygnatury akt, np.:
 * - "VI Nc-e 148201/26"
 * - "I C 412/2026"
 * - "Km 842/26"
 * - "II K 88/25"
 * - "Nc-e" (sam kod repertorium)
 */
export function decodeCaseSignature(rawInput: string): DecodedSignature {
  const cleaned = rawInput.trim().replaceAll(/\s+/g, ' ');
  if (cleaned === '') {
    return { raw: '', matched: false, division: null, repertorium: null, caseNumber: null, year: null };
  }

  // Pełny wzorzec: opcjonalny rzymski numer wydziału + kod repertorium + opcjonalny numer/rok
  const fullPattern = /^(?:([IVXLCDM]+)\s+)?(Nc-e|GNc|Kmp|GKm|GC|Nc|Ns|RC|Km|Kw|GU|C|U|P|K|W)(?:\s+(\d+)(?:\s*\/\s*(\d{2,4}))?)?$/i;
  const fullMatch = fullPattern.exec(cleaned);
  if (fullMatch) {
    const division = fullMatch[1] ? fullMatch[1].toUpperCase() : null;
    const rawCode = fullMatch[2] ?? '';
    const spec = CODE_INDEX.get(rawCode.toLowerCase()) ?? null;
    const caseNumber = fullMatch[3] ?? null;
    const rawYear = fullMatch[4] ?? null;
    const year = rawYear && rawYear.length === 2 ? `20${rawYear}` : rawYear;
    return {
      raw: cleaned,
      matched: spec !== null,
      division,
      repertorium: spec,
      caseNumber,
      year,
    };
  }

  // Fallback: wyłap znany kod repertorium jako osobny token w dłuższym napisie z koperty
  const tokens = cleaned.split(/[\s,;:()]+/);
  for (const token of tokens) {
    const spec = CODE_INDEX.get(token.toLowerCase());
    if (spec) {
      return {
        raw: cleaned,
        matched: true,
        division: null,
        repertorium: spec,
        caseNumber: null,
        year: null,
      };
    }
  }

  return { raw: cleaned, matched: false, division: null, repertorium: null, caseNumber: null, year: null };
}
