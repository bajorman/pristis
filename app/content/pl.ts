// Polish copy (served at /pl/). Same shape as en.ts, checked by the Content
// type. No prices on the site: formats give typical durations only.
import type { Content, Entry } from "./en";

export const pl: Content = {
  locale: "pl",
  meta: {
    title: "Pristis Management — przegląd systemów AI, ratowanie projektów IT, fractional CTO",
    description:
      "Niezależne wsparcie dla prezesów i liderów technologii: ocena jakości, kosztu i kontroli systemów oraz agentów AI przed skalowaniem, ratowanie zagrożonych projektów IT oraz przywództwo technologiczne jako fractional lub interim CTO. Wyłącznie B2B.",
    ogTitle: "Pristis Management — AI gotowe do wdrożenia, projekty IT z powrotem na torach",
    ogLocale: "pl_PL",
    privacyTitle: "Prywatność",
    privacyDescription: "Jak PRISTIS Paweł Bajorek (Pristis Management) przetwarza dane osobowe.",
  },

  nav: [
    { href: "#services", label: "Usługi" },
    { href: "#ai-work", label: "Projekty AI" },
    { href: "#approach", label: "Podejście" },
    { href: "#about", label: "O mnie" },
  ],

  hero: {
    eyebrow: "Doradztwo dla prezesów i liderów technologii",
    title: "Sprawdź, czy Twój system AI jest gotowy do wdrożenia.",
    accent: "Poprowadź trudny projekt IT do końca.",
    lead: "Pomagam zarządom i liderom technologii ocenić jakość oraz koszt systemów AI, ratować zagrożone projekty i prowadzić zespoły jako fractional CTO. Ponad 20 lat budowania organizacji inżynierskich – i pracujesz bezpośrednio ze mną.",
    primary: "Porozmawiajmy o projekcie (30 min)",
    secondary: "Zobacz wszystkie usługi",
    entriesTitle: "Najczęściej zaczynamy od",
    entries: [
      {
        id: "ai-health-check",
        offer: "Przegląd systemu AI",
        note: "Po pilotażu AI lub agenta",
        result: "Jakość, koszt i lista poprawek w 2 tygodnie",
        icon: "pulse",
      },
      {
        id: "project-rescue",
        offer: "Ratowanie projektu IT",
        note: "Opóźnienie lub przekroczony budżet",
        result: "Diagnoza i plan 30/60/90 dni w 2 tygodnie",
        icon: "lifebuoy",
      },
      {
        id: "fractional-cto",
        offer: "Fractional CTO",
        note: "Luka w przywództwie technologicznym",
        result: "Lider technologii i AI kilka dni w miesiącu",
        icon: "compass",
      },
    ],
  },

  facts: [
    { value: "20+", label: "lat w IT i przywództwie technologicznym" },
    { value: "300", label: "inżynierów w organizacji, którą kierowałem" },
    { value: "$100M+", label: "budżetów IT, którymi zarządzałem" },
    { value: "10+", label: "transformacji chmurowych (GCP, AWS, Azure)" },
  ],

  industries: ["Bankowość", "Technologie lotnicze", "Energetyka", "Logistyka", "Ochrona zdrowia", "Sektor publiczny"],

  // Services: the three engagements most clients start with (each opened by
  // the client's question), then every other service, folded, in two groups.
  // Entry ids match the hero offers (anchors, analytics).
  entries: {
    kicker: "Usługi",
    title: "Zacznij od jednego konkretnego kroku,",
    accent: "a potem rozwijajmy współpracę.",
    lead: "Większość klientów zaczyna od jednej z trzech form współpracy, każda z określonym rezultatem. Pozostałe usługi na nich się opierają.",
    cta: "Zapytaj o to",
    moreTitle: "Wszystkie usługi",
    moreNote: "Węższe lub kolejne kroki, często po jednej z trzech form powyżej.",
    featured: [
      {
        id: "ai-health-check",
        title: "Przegląd systemu AI",
        time: "2 tygodnie",
        q: "„Zrobiliśmy pilotaż AI. Skąd mamy wiedzieć, czy jest wystarczająco dobry?”",
        text: "Dla CTO i właścicieli produktu po pilotażu. Jeden asystent, agent lub proces, sprawdzony na próbce realnych przypadków: jakość odpowiedzi, koszt zapytania, czas odpowiedzi, bezpieczeństwo i monitoring – a dla agentów uprawnienia, zatwierdzanie i rejestr działań. Dostajesz listę poprawek uszeregowaną według wpływu i rekomendację kolejnego kroku.",
        icon: "pulse",
      },
      {
        id: "project-rescue",
        title: "Ratowanie projektu IT",
        time: "2 tygodnie",
        q: "„Projekt jest opóźniony, budżet się kończy, a każdy raport mówi »prawie gotowe«.”",
        text: "Dla prezesa, CIO lub sponsora opóźnionego albo przekraczającego budżet projektu. Niezależna diagnoza i plan naprawczy 30/60/90 dni, którego obronisz przed zarządem. Prowadzenie naprawy to osobny, kolejny etap.",
        icon: "lifebuoy",
      },
      {
        id: "fractional-cto",
        title: "Fractional CTO",
        time: "od 2 dni w miesiącu",
        q: "„Potrzebujemy CTO, ale nie na pełen etat. Da się tak?”",
        text: "Doświadczone przywództwo technologiczne bez zatrudniania na etat: architektura, priorytety, zespół i dostarczanie, decydowane razem z Tobą w stałym rytmie. Także jako lider Twojego programu AI (fractional Chief AI Officer). Szerszy mandat wymaga więcej czasu w miesiącu, ustalonego na początku.",
        icon: "compass",
      },
    ] as Entry[],
    groups: [
      {
        title: "AI w praktyce",
        items: [
          {
            id: "ai-sprint",
            title: "AI Sprint",
            time: "5 dni",
            text: "Jeden proces, uzgodniona próbka danych i ograniczony prototyp z wynikiem testu, żeby decyzja „budujemy czy nie” opierała się na dowodach. Potrzebny jest sponsor, dostęp do danych, zatwierdzone środowisko i brak złożonej integracji; bez danych zaczynamy od diagnozy.",
            icon: "bolt",
          },
          {
            id: "ai-strategy",
            title: "Strategia AI i wybór zastosowań",
            time: "warsztat 1–2 dni · strategia 3–4 tygodnie",
            text: "Warsztat decyzyjny dla zarządu: priorytety, ryzyka i kolejne decyzje. W razie potrzeby strategia z planem, właścicielami i finansowaniem, a dla każdego zastosowania wariant buduj / kup / odłóż. Ład w obszarze AI dopasowany do zastosowania: polityka korzystania z AI, rejestr systemów AI i wstępna kwalifikacja ryzyka według AI Act; ocena prawna pozostaje po stronie Twoich prawników.",
            icon: "compass",
          },
          {
            id: "ai-engineering",
            title: "Budowa aplikacji AI",
            time: "6–12 tygodni",
            text: "Projektuję architekturę i prowadzę budowę: asystenci na wiedzy firmy (RAG), agenci korzystający z Twoich narzędzi, wybór modelu. Kto implementuje, kto utrzymuje system i jak przekazujemy kod – ustalamy na początku.",
            icon: "spark",
          },
          {
            id: "llmops",
            title: "Gotowość produkcyjna AI i agentów (LLMOps)",
            time: "3–6 tygodni",
            text: "Kolejny etap po przeglądzie systemu AI: kryteria odbioru, zabezpieczenia i ochrona przed prompt injection, monitoring, procedury operacyjne i wskazany właściciel. Dla agentów także zakres uprawnień, zatwierdzanie kluczowych działań przez człowieka, rejestr działań i limity kosztów.",
            icon: "layers",
          },
          {
            id: "ai-coding-pilot",
            title: "AI dla zespołów inżynierskich",
            time: "4–8 tygodni",
            text: "Zasady bezpiecznego korzystania z asystentów i agentów do programowania, a potem pilotaż na porównywalnej pracy: czas od zmiany do wdrożenia, poprawki po review i regresje, zmierzone względem poziomu wyjściowego. Widzisz, czy zysk jest realny.",
            icon: "chart",
          },
          {
            id: "cost-optimisation",
            title: "Optymalizacja kosztów chmury i AI",
            time: "3–6 tygodni",
            text: "Przegląd rachunków za chmurę i modele AI, z oszczędnościami, które da się wdrożyć i zmierzyć. Jeśli wynagrodzenie zależy od oszczędności, najpierw uzgadniamy punkt wyjścia, wolumeny, rabaty, koszty zmiany, okres pomiaru i jakość.",
            icon: "chart",
          },
          {
            id: "due-diligence",
            title: "Techniczne due diligence, także AI",
            time: "2–4 tygodnie",
            text: "Dla funduszy VC i PE: technologia, architektura, zespół, zależność od dostawców i koszty – oraz to, czy AI w spółce to realna przewaga, czy nakładka na cudzy model. Rejestr ryzyk i podsumowanie dla komitetu inwestycyjnego.",
            icon: "search",
          },
        ] as Entry[],
      },
      {
        title: "Przywództwo technologiczne",
        items: [
          {
            id: "interim-cto",
            title: "Interim CTO",
            time: "określony czas",
            text: "Na czas wakatu lub zmiany: mandat, dostępność, rytm pracy i przekazanie roli stałemu liderowi ustalamy przed startem.",
            icon: "compass",
          },
          {
            id: "tech-audit",
            title: "Audyt technologii i architektury",
            time: "3–5 tygodni",
            text: "Dla firm bez nagłego kryzysu: co działa, co blokuje rozwój, gdzie jest dług technologiczny. Dostajesz rejestr ryzyk i plan zmian. Test penetracyjny bezpieczeństwa to osobna usługa.",
            icon: "search",
          },
          {
            id: "delivery",
            title: "Dostarczanie i zarządzanie projektami",
            time: "diagnoza 2–3 tygodnie · zmiany 2–4 miesiące",
            text: "Przewidywalna realizacja projektów: priorytety, ład portfelowy, działające PMO i dopasowana metoda (PRINCE2, praktyki PMI, agile albo połączenie).",
            icon: "layers",
          },
          {
            id: "org-design",
            title: "Procesy inżynierskie i projektowanie organizacji",
            time: "2–4 miesiące",
            text: "Struktura zespołów pod szybki przepływ, mniej zależności, CI/CD i zarządzanie wydaniami. Mierzone przepływem, liczbą przekazań i czasem do produkcji.",
            icon: "flow",
          },
          {
            id: "scaled-agile",
            title: "Scaled Agile (SAFe®)",
            time: "pierwszy ART w 8–12 tygodni",
            text: "Dla kilku zespołów pracujących nad jednym produktem. Po ocenie gotowości, mandatu i dostępności zespołów: strumienie wartości i uruchomienie pierwszego Agile Release Train (ART) z pierwszym PI Planning.",
            icon: "train",
          },
          {
            id: "leadership-dev",
            title: "Rozwój liderów i rekrutacja",
            time: "1:1 co miesiąc · grupa 3–6 miesięcy",
            text: "Mentoring jeden na jeden dla CTO i VP of Engineering, program dla menedżerów inżynierii oraz pomoc w rekrutacji na kluczowe role i plan sukcesji.",
            icon: "compass",
          },
        ] as Entry[],
      },
    ],
  },

  // Own AI projects from 2026 (master CV, section 4.11), described technically,
  // without project names or private details.
  cases: {
    kicker: "Projekty AI z 2026 roku",
    title: "Systemy AI zbudowane w 2026 roku,",
    accent: "zmierzone, a nie pokazane na demo.",
    lead: "Moje własne projekty: jako właściciel produktu i architekt kierowałem agentami AI do programowania. Tą samą metodą pracuję z klientami: najpierw ewaluacja, znany koszt każdego kroku, zabezpieczenia przed uruchomieniem.",
    items: [
      {
        title: "Aplikacja wieloagentowa LLM",
        tag: "Web i telefon · w użyciu",
        text: "Panel „ekspertów” LLM z krytykiem i etapem triażu, na semantycznej bazie wiedzy z ponad 770 źródeł. Konta użytkowników, panel administratora i zasady bezpieczeństwa; korzystają z niej inne osoby beze mnie.",
        points: [
          "Zestaw ewaluacyjny 46 przypadków testowych, oceniany przez model-sędziego (LLM-as-a-judge) i uruchamiany jako testy regresji",
          "Pomiar pokazał, że mniejszy model dorównuje najmocniejszemu w krokach eksperckich, więc każdy krok dostaje własny model, taniej",
          "Runda odpowiedzi skrócona z ok. 60 do ok. 31 sekund przy tej samej trafności",
          "Zużycie tokenów, koszt API na użytkownika i prognoza budżetu w panelu administratora",
        ],
        icon: "spark",
      },
      {
        title: "Produkcyjna aplikacja webowa (PWA)",
        tag: "22 wydania w 9 dni",
        text: "Dostarczona przez pull requesty przygotowane przez agentów AI do programowania, łącznie z migracją danych z poprzedniej aplikacji.",
        points: [
          "TypeScript, Preact, Vite i baza danych offline w przeglądarce",
          "Testy automatyczne i ciągła integracja przy każdej zmianie",
          "Wdrożenie na globalnej sieci brzegowej",
        ],
        icon: "bolt",
      },
      {
        title: "Zaplanowany agent AI do poczty i stron WWW",
        tag: "Działa według harmonogramu",
        text: "Czyta pocztę i strony WWW, ocenia i usuwa duplikaty, prowadzi rejestr ze stroną decyzji na telefon i przygotowuje dopasowane dokumenty (DOCX, PDF).",
        points: [
          "Poczta i przeglądarka podłączone przez Model Context Protocol (MCP)",
          "Twarde zabezpieczenia: nic nie wychodzi bez zgody, brak dostępu do haseł, zatrzymanie przy CAPTCHA",
          "Decyduje człowiek; agent przygotowuje",
        ],
        icon: "pulse",
      },
    ],
  },

  // Principles for AI and for teams, and results that back them.
  approach: {
    kicker: "Podejście",
    title: "Mniej szumu,",
    accent: "więcej dowodów.",
    items: [
      {
        title: "Zacznij od problemu, nie od modelu",
        text: "Najpierw proces i miara, która ma znaczenie, potem technologia. Czasem najlepsza odpowiedź to prostsze narzędzie – albo w ogóle bez AI.",
      },
      {
        title: "Najpierw ewaluacja, potem skala",
        text: "Bez zbioru testowego i kryteriów jakości nie ma wdrożenia. Koszt i czas odpowiedzi są częścią architektury, a nie niespodzianką na fakturze.",
      },
      {
        title: "Projektuj zespoły pod przepływ",
        text: "Struktura zespołów wyznacza tempo dostarczania bardziej niż jakakolwiek metodyka. Lider zarządza systemem, a nie każdym krokiem.",
      },
      {
        title: "Szczerość i jasna odpowiedzialność",
        text: "Uczciwa informacja zwrotna, jasne granice decyzji i człowiek w pętli – w zespołach i w systemach AI.",
      },
    ],
    recordTitle: "Wyniki",
    record: [
      "Dział IT zbudowany od etapu startupu do ok. 100 osób w 2 lata, z produktem wdrożonym w 8 krajach",
      "Czas dostarczania oprogramowania skrócony o połowę",
      "Produkt uczenia maszynowego do sprzedaży usług lotniczych, zbudowany z globalnym partnerem technologicznym",
      "Duże programy w bankowości, technologiach lotniczych i energetyce, prowadzone metodą, która pasuje",
    ],
  },

  steps: {
    kicker: "Jak pracuję",
    title: "Krótkie etapy, jasne zobowiązania",
    items: [
      {
        when: "Tydzień 0",
        title: "Rozmowa wstępna",
        text: "30 minut, bezpłatnie: gdzie jesteś i czy jestem właściwą osobą, żeby pomóc.",
      },
      {
        when: "Tygodnie 1–3",
        title: "Diagnoza",
        text: "Na piśmie: co zrobimy, jaki będzie rezultat i jak go zmierzymy.",
      },
      {
        when: "Tygodnie 4–12",
        title: "Realizacja",
        text: "Z Twoim zespołem, a nie obok niego: krótkie cykle i regularne przeglądy z zarządem.",
      },
      {
        when: "Na koniec",
        title: "Przekazanie",
        text: "Dokumentacja, miary i instrukcje operacyjne. Pozostaję dostępny, gdy będę potrzebny.",
      },
    ],
  },

  about: {
    kicker: "O mnie",
    name: "Paweł Bajorek",
    role: "Założyciel, Pristis Management",
    text: [
      "Od ponad 20 lat buduję oprogramowanie i zespoły, które je tworzą: od programisty i architekta w dużym software house, przez programy w bankowości i w globalnej firmie technologicznej dla lotnictwa, po rolę Software Engineering Director w globalnej firmie technologicznej z branży energetycznej, gdzie kierowałem organizacją liczącą ok. 300 inżynierów. Mam certyfikaty PMP®, PRINCE2® i Scrum i wybieram metodę, która pasuje do firmy, a nie tę, która jest modna.",
      "Jako matematyk (AGH, do tego MBA) rozumiem AI od środka – jak uczą się modele, dlaczego się mylą i gdzie są ich granice. Dziś buduję własne systemy AI jako właściciel produktu i architekt, kierując agentami AI do programowania – z ewaluacją, kontrolą kosztów i zabezpieczeniami od pierwszego dnia. Z każdym klientem pracuję osobiście – bez przekazywania projektu juniorom i bez prezentacji, które niczego nie zmieniają.",
    ],
    credentialsTitle: "Wykształcenie i certyfikaty",
    credentials: [
      "MBA — Uniwersytet WSB",
      "Magister matematyki stosowanej — AGH",
      "PMP® — Project Management Institute (zdobyty w 2011)",
      "PRINCE2® Practitioner (2009)",
      "Professional Scrum Master I",
      "ITIL® Foundation",
    ],
    nameNote:
      "Skąd nazwa? Po łacinie pristis oznaczała szybki okręt wojenny. Tak nazywał się też jeden ze statków Eneasza w „Eneidzie” Wergiliusza. Tak widzę swoją rolę: pomóc Ci wyznaczyć kurs i sprawnie poprowadzić zmianę do celu.",
    booksTitle: "Książki, które ukształtowały moją pracę",
    books: "Winning (Jack i Suzy Welch) · Management 3.0 (Jurgen Appelo) · Team Topologies (Matthew Skelton, Manuel Pais) · Quo vAIdis (Andrzej Dragan) · AI Engineering (Chip Huyen)",
    linkedin: "Profil na LinkedIn",
  },

  faq: {
    kicker: "FAQ",
    title: "Najczęstsze pytania",
    items: [
      {
        q: "Jak ustalamy koszt współpracy?",
        a: "Po pierwszej rozmowie proponuję na piśmie zakres i wycenę. Może to być projekt o określonym zakresie, kilka dni w miesiącu (np. jako fractional CTO), rola interim na określony czas albo – przy optymalizacji kosztów – wynagrodzenie powiązane z oszczędnościami mierzonymi względem uzgodnionego punktu wyjścia. Pracuję wyłącznie z firmami (B2B), w Polsce i za granicą, zdalnie i na miejscu.",
      },
      {
        q: "Tylko doradzasz, czy pomagasz też budować systemy AI?",
        a: "Jedno i drugie. Projektuję architekturę, ustalam kryteria jakości i prowadzę budowę razem z Twoim zespołem; kto pisze kod, kto utrzymuje system i jak go przekazujemy – ustalamy przed startem. Modele wybieram na podstawie testów na Twoich przypadkach, a nie publicznych rankingów.",
      },
      {
        q: "Jak zachować kontrolę nad danymi i agentami AI?",
        a: "To pierwszy temat w każdym projekcie: jakie modele, gdzie przetwarzane są dane, zasady dostępu i to, jak dostawca modelu może korzystać z danych. Agenci dostają jasny zakres uprawnień, zatwierdzanie kluczowych działań przez człowieka, rejestr działań i limity kosztów. Pomagam wdrożyć techniczne środki wynikające z RODO i AI Act; ocenę prawną uzgadniamy z Twoimi prawnikami.",
      },
    ],
  },

  contact: {
    title: "Porozmawiajmy o Twoim projekcie.",
    text: "Napisz kilka zdań o swojej sytuacji: o czym musisz zdecydować i do kiedy. Odpowiem i zaproponuję termin 30-minutowej rozmowy.",
    subject: "Rozmowa 30 min",
    button: "Napisz w sprawie rozmowy",
    copy: "Kopiuj adres",
    copied: "Skopiowano",
    topic: "Temat:",
    hint: "Przycisk otwiera Twój program pocztowy. Jeśli nic się nie dzieje, skopiuj adres powyżej.",
    privacy: "Jak przetwarzam Twoje dane",
  },

  ui: {
    bookCall: "Porozmawiajmy",
    skip: "Przejdź do treści",
    menu: "Menu",
    close: "Zamknij",
    contact: "Kontakt",
    mainMenu: "Menu główne",
    footerMenu: "Stopka",
    privacy: "Prywatność",
    backHome: "Wróć na stronę główną",
    home: "Pristis Management — na górę strony",
    workedWith: "Doświadczenie w",
    heroCaption: "Ponad 20 lat w technologii",
    timeNote:
      "Czasy realizacji to typowy czas projektu liczony od uzyskania dostępu do ludzi i danych; zależą od zakresu, gotowości zespołu i dostępności sponsora po Twojej stronie.",
    heroAlt: "Paweł Bajorek, założyciel Pristis Management",
    switchLabel: "EN",
    switchTitle: "English version",
  },
};
