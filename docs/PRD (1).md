# PRD: "Atlas Obecności" — Platforma mbU

## Kontekst

**Organizacja:** Stowarzyszenie mali bracia Ubogich (mbU) — przeciwdziała samotności osób starszych w Polsce poprzez Program "Obecność" (wolontariusze budują długoterminowe relacje z seniorami).

**Skala:** 14 miast, 1100 wolontariuszy, 1030 seniorów, 960 par wolontariusz-senior, ~100 000h odwiedzin/rok.

**Problem z briefu:** Polska ma 10 mln seniorów (26,6% społeczeństwa). 73% mieszka samotnie, 62% doświadcza izolacji. mbU potrzebuje **narzędzia / bazy wiedzy** dostępnej dla szerokiej publiczności — o starzeniu się, komunikacji międzypokoleniowej i dostępnym wsparciu.

**Ograniczenia:** 1 osoba + Claude Code, Next.js, max ~1h na MVP.

---

## Wizja produktu

**"Atlas Obecności"** to platforma webowa, która łączy:
- Wizualizację skali problemu samotności seniorów w Polsce
- Interaktywną mapę placówek mbU z geolokalizacją
- Bazę wiedzy o starzeniu się i komunikacji
- System rekrutacji wolontariuszy z automatycznym dopasowaniem do najbliższej placówki
- Narzędzia wspierające wolontariuszy w codziennej pracy z seniorami

---

## Sekcje aplikacji (szczegółowy opis)

### 1. HERO — "Samotność ma twarz" (landing / first screen)

Emocjonalny ekran wejściowy z animowanymi statystykami:

```
┌─────────────────────────────────────────────────┐
│  ┌─────────┐                                    │
│  │  LOGO   │  mali bracia Ubogich               │
│  │   mbU   │  przyjaciele osób starszych         │
│  └─────────┘                                    │
│                                                 │
│     W Polsce 10 000 000 seniorów                │
│     czeka na obecność drugiego człowieka.       │
│                                                 │
│  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐       │
│  │ 73%  │  │ 62%  │  │ 48%  │  │ 13%  │       │
│  │mieszka│  │izola-│  │brak  │  │nigdy │       │
│  │samot- │  │cja   │  │towar.│  │nie   │       │
│  │nie    │  │      │  │      │  │wych. │       │
│  └──────┘  └──────┘  └──────┘  └──────┘       │
│                                                 │
│  [ Chcę pomóc ]    [ Szukam wsparcia ]          │
│                                                 │
└─────────────────────────────────────────────────┘
```

**Wow-factor:** Liczby animują się od 0 do wartości docelowej (counter animation). Tło z subtelnymi zdjęciami seniorów w stylu mbU.

---

### 2. MAPA — "Gdzie jesteśmy"

Interaktywna mapa Polski z 14 pinami placówek mbU.

```
┌─────────────────────────────────────────────────┐
│  Znajdź placówkę mbU blisko siebie              │
│                                                 │
│  🔍 [Wpisz miasto lub kod pocztowy...]          │
│  [ 📍 Użyj mojej lokalizacji ]                  │
│                                                 │
│       ┌─────────────────────┐                   │
│       │    MAPA POLSKI      │  ┌──────────────┐│
│       │                     │  │ Warszawa     ││
│       │   o Gniezno         │  │ ul. Hoża 27  ││
│       │      o Warszawa ●   │  │              ││
│       │   o Poznań          │  │ 📞 22 XXX    ││
│       │      o Łódź         │  │ 156 wolon.   ││
│       │   o Wrocław         │  │ 142 seniorów ││
│       │      o Kraków       │  │              ││
│       │         o Tarnów    │  │ 📏 2.3 km    ││
│       │                     │  │   od Ciebie   ││
│       └─────────────────────┘  │              ││
│                                │ [Zgłoś się →]││
│                                └──────────────┘│
└─────────────────────────────────────────────────┘
```

**Wow-factor:**
- **Geolokalizacja przeglądarki** — po kliknięciu "Użyj mojej lokalizacji" automatycznie pokazuje najbliższą placówkę z odległością w km
- Kliknięcie pinu → slide-in panel z danymi placówki, liczbą wolontariuszy, seniorów, kontaktem
- Kolor pinu zmienia się wg zapotrzebowania (zielony = ok, pomarańczowy = potrzebni wolontariusze)

**Dane 14 miast:** Warszawa, Poznań, Wrocław, Kraków, Łódź, Lublin, Katowice, Gniezno, Legionowo, Pruszków, Pabianice, Świdnik, Tarnów, Wałbrzych

---

### 3. FORMULARZ — "Zostań wolontariuszem"

Wieloetapowy formularz zgłoszeniowy z automatycznym dopasowaniem do placówki.

```
┌─────────────────────────────────────────────────┐
│  Zostań wolontariuszem mbU                      │
│  ━━━━━━━━━━●━━━━━━━━━○━━━━━━━━━○               │
│  Krok 1/3: O Tobie                              │
│                                                 │
│  Imię:        [________________]                │
│  Nazwisko:    [________________]                │
│  Email:       [________________]                │
│  Telefon:     [________________]                │
│  Miasto:      [________________] 📍 auto        │
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │ 📍 Najbliższa placówka: Warszawa       │    │
│  │    ul. Hoża 27 (2.3 km od Ciebie)      │    │
│  │    Aktualnie szukamy: 12 wolontariuszy  │    │
│  └─────────────────────────────────────────┘    │
│                                                 │
│                              [ Dalej → ]        │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  Krok 2/3: Twoja dostępność                     │
│                                                 │
│  Ile czasu możesz poświęcić?                    │
│  ○ 1-2h tygodniowo                              │
│  ● 3-4h tygodniowo                              │
│  ○ Więcej niż 4h tygodniowo                     │
│                                                 │
│  Preferowany kontakt z seniorem:                │
│  ☑ Wizyty osobiste                              │
│  ☑ Rozmowy telefoniczne                         │
│  ☐ Videocall                                    │
│                                                 │
│  Kiedy możesz?                                  │
│  ☑ Poniedziałek  ☐ Wtorek  ☑ Środa             │
│  ☐ Czwartek  ☑ Piątek  ☑ Sobota  ☐ Niedziela   │
│                                                 │
│                    [ ← Wstecz ] [ Dalej → ]     │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  Krok 3/3: Motywacja                            │
│                                                 │
│  Co motywuje Cię do wolontariatu?               │
│  [                                    ]         │
│  [                                    ]         │
│                                                 │
│  Czy masz doświadczenie w pracy z seniorami?    │
│  ○ Tak, opiekuję się bliskim seniorem           │
│  ● Nie, ale chcę się nauczyć                    │
│  ○ Tak, pracuję/pracowałem w opiece             │
│                                                 │
│  ☑ Wyrażam zgodę na przetwarzanie danych...     │
│                                                 │
│         [ ← Wstecz ] [ 🎉 Wyślij zgłoszenie ]  │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│                                                 │
│           🎉 Dziękujemy!                        │
│                                                 │
│  Twoje zgłoszenie trafiło do placówki           │
│  mbU Warszawa.                                  │
│                                                 │
│  Koordynator skontaktuje się z Tobą             │
│  w ciągu 3 dni roboczych.                       │
│                                                 │
│  Tymczasem przygotuj się do wolontariatu:       │
│  → Jak rozmawiać z seniorem?                    │
│  → Ćwiczenia pamięci do wspólnej zabawy         │
│  → Tematy do pierwszej rozmowy                  │
│                                                 │
│  [ Udostępnij znajomym 🔗 ]                    │
│                                                 │
└─────────────────────────────────────────────────┘
```

**Wow-factor:**
- Auto-detect miasta z geolokalizacji → od razu pokazuje najbliższą placówkę
- Informacja o zapotrzebowaniu ("szukamy 12 wolontariuszy") buduje urgency
- Po wysłaniu → linki do bazy wiedzy (retention)
- Dane zapisywane do JSON/localStorage (demo) lub opcjonalnie do Supabase

---

### 4. SZUKAM WSPARCIA — "Pomoc dla seniora lub bliskiego"

Ścieżka dla osób szukających pomocy dla siebie lub bliskiego seniora.

```
┌─────────────────────────────────────────────────┐
│  Szukasz wsparcia dla seniora?                  │
│                                                 │
│  Kim jesteś?                                    │
│  ┌──────────────┐  ┌──────────────┐             │
│  │  👴 Jestem   │  │  👨‍👩‍👧 Szukam  │             │
│  │   seniorem   │  │   dla bliskiej│             │
│  │              │  │   osoby       │             │
│  └──────────────┘  └──────────────┘             │
│                                                 │
│  Gdzie mieszkasz?                               │
│  [Wpisz miasto...________] 📍                   │
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │ ✅ Dobra wiadomość!                     │    │
│  │ mbU działa w Twoim mieście (Kraków)    │    │
│  │                                         │    │
│  │ Zadzwoń: 📞 12 XXX XX XX               │    │
│  │ lub napisz: krakow@malibracia.org.pl   │    │
│  │                                         │    │
│  │ [ Wypełnij formularz kontaktowy ]       │    │
│  └─────────────────────────────────────────┘    │
│                                                 │
│  ── lub jeśli mbU nie działa w Twoim mieście: ──│
│                                                 │
│  │ Inne organizacje pomocowe w Twojej okolicy: │
│  │ • Telefon Zaufania dla Seniorów: 22 635...  │
│  │ • MOPS w Twoim mieście                      │
│  │ • Caritas — wolontariat senioralny           │
│  └─────────────────────────────────────────────┘│
└─────────────────────────────────────────────────┘
```

**Wow-factor:**
- Jeśli mbU działa w mieście → bezpośredni kontakt + formularz
- Jeśli NIE działa → nie zostawiamy usera z niczym, dajemy alternatywy (Telefon Zaufania, MOPS, Caritas)
- To pokazuje jurorom dojrzałość rozwiązania i empatię wobec usera

---

### 5. BAZA WIEDZY — "Zrozum starość"

Karty edukacyjne z materiałów mbU, w formacie łatwym do przeglądania.

```
┌─────────────────────────────────────────────────┐
│  Baza wiedzy                                    │
│  Wszystko, co powinieneś wiedzieć o starości    │
│                                                 │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐          │
│  │ 🧠      │ │ 💬      │ │ 🧩      │          │
│  │Zrozumieć│ │ Jak     │ │Ćwicze-  │          │
│  │ starość │ │rozmawia │ │nia      │          │
│  │         │ │z senio- │ │pamięci  │          │
│  │         │ │rem      │ │         │          │
│  └─────────┘ └─────────┘ └─────────┘          │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐          │
│  │ 🤝      │ │ 📊      │ │ 🗣️      │          │
│  │Budowanie│ │Osamot-  │ │Startery │          │
│  │relacji  │ │nienie w │ │rozmów   │          │
│  │         │ │liczbach │ │         │          │
│  └─────────┘ └─────────┘ └─────────┘          │
└─────────────────────────────────────────────────┘
```

Po kliknięciu karty → rozwinięcie z treścią artykułu.

**Karty treści (na bazie istniejących materiałów mbU):**

1. **Zrozumieć starość** — jak przebiega starzenie się, zmiany fizyczne i psychiczne
2. **Jak rozmawiać z seniorem** — aktywne słuchanie, komunikat JA, pytania otwarte vs zamknięte
3. **Ćwiczenia pamięci** — interaktywne ćwiczenia do wspólnego wykonania (z PDF mbU)
4. **Budowanie relacji** — jak nawiązać i utrzymać przyjacielską relację
5. **Osamotnienie w liczbach** — dane z raportu infuture, infografiki
6. **Startery rozmów** — losowa karta z pytaniem do rozmowy z seniorem (z bazy mbU)

**Wow-factor w sekcji "Startery rozmów":**
- Przycisk "Losuj pytanie" → animowana karta z pytaniem do rozmowy
- Kategorie: wspomnienia, humor, codzienność, marzenia
- Można zapisać ulubione pytania

---

### 6. AI ASYSTENT — "Zapytaj o starość" (bonus wow-factor)

Mały floating chat bubble w rogu ekranu — AI asystent oparty na Claude API.

```
┌───────────────────────────────┐
│  🤖 Asystent mbU              │
│  ─────────────────────────    │
│  Cześć! Jestem tu, żeby      │
│  pomóc Ci zrozumieć          │
│  starość i osamotnienie.     │
│                               │
│  Zapytaj mnie o:              │
│  • Jak rozmawiać z babcią?   │
│  • Ćwiczenia pamięci          │
│  • Gdzie szukać pomocy?      │
│                               │
│  [Wpisz pytanie...______] ➤  │
└───────────────────────────────┘
```

**System prompt AI:** wiedza z materiałów mbU + empatyczny ton + kierowanie do konkretnych sekcji strony.

---

### 7. LICZNIK WPŁYWU — "Razem możemy więcej" (footer wow-factor)

Żywy licznik pokazujący wpływ społeczności mbU:

```
┌─────────────────────────────────────────────────┐
│  Razem możemy więcej                            │
│                                                 │
│  ┌───────┐  ┌───────┐  ┌───────┐  ┌───────┐   │
│  │ 1 100 │  │ 1 030 │  │  960  │  │100000h│   │
│  │wolon- │  │senio- │  │ par   │  │odwie- │   │
│  │tariuszy│ │rów    │  │       │  │dzin   │   │
│  └───────┘  └───────┘  └───────┘  └───────┘   │
│                                                 │
│  💙 Od Twojego zgłoszenia dzieli Cię 30 sekund │
│                                                 │
│  [ Zostań wolontariuszem → ]                    │
│                                                 │
│  ─────────────────────────────────────────────  │
│  © 2026 Stowarzyszenie mali bracia Ubogich     │
│  KRS: 0000160750 | info@malibracia.org.pl      │
└─────────────────────────────────────────────────┘
```

---

## Stack techniczny

| Warstwa | Technologia |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS + shadcn/ui |
| Mapa | SVG mapa Polski (custom) lub react-simple-maps |
| Animacje | Framer Motion (countery, karty, przejścia) |
| AI Chat | Claude API via Vercel AI SDK |
| Geolokalizacja | Browser Geolocation API + Haversine distance |
| Dane placówek | Statyczny JSON z 14 miastami (lat/lng, kontakt, statystyki) |
| Formularze | React Hook Form + Zod validation |
| Deployment | Vercel |

---

## Dane placówek mbU (do wbudowania)

```json
[
  { "city": "Warszawa", "lat": 52.2297, "lng": 21.0122 },
  { "city": "Poznań", "lat": 52.4064, "lng": 16.9252 },
  { "city": "Wrocław", "lat": 51.1079, "lng": 17.0385 },
  { "city": "Kraków", "lat": 50.0647, "lng": 19.9450 },
  { "city": "Łódź", "lat": 51.7592, "lng": 19.4560 },
  { "city": "Lublin", "lat": 51.2465, "lng": 22.5684 },
  { "city": "Katowice", "lat": 50.2649, "lng": 19.0238 },
  { "city": "Gniezno", "lat": 52.5348, "lng": 17.5828 },
  { "city": "Legionowo", "lat": 52.4003, "lng": 20.9275 },
  { "city": "Pruszków", "lat": 52.1707, "lng": 20.8040 },
  { "city": "Pabianice", "lat": 51.6643, "lng": 19.3548 },
  { "city": "Świdnik", "lat": 51.2198, "lng": 22.6951 },
  { "city": "Tarnów", "lat": 50.0121, "lng": 20.9858 },
  { "city": "Wałbrzych", "lat": 50.7714, "lng": 16.2844 }
]
```

---

## Plan realizacji (1h z Claude Code)

| Czas | Task | Opis |
|---|---|---|
| 0-5 min | Setup | `npx create-next-app`, Tailwind, shadcn/ui, struktura folderów |
| 5-15 min | Hero + Layout | Navbar z logo mbU, hero z animated counters, footer |
| 15-25 min | Mapa | SVG mapa Polski + 14 pinów + panel boczny z danymi + geolokalizacja |
| 25-35 min | Formularz wolontariusza | Multi-step form + auto-matching do placówki + geolocation |
| 35-45 min | "Szukam wsparcia" | Ścieżka dla seniorów/rodzin + fallback na inne organizacje |
| 45-55 min | Baza wiedzy | Karty edukacyjne + startery rozmów + losowanie pytań |
| 55-60 min | Polish + deploy | Final tweaks, responsywność, deploy na Vercel |
| Bonus | AI Chat | Floating chatbot z Claude API (jeśli starczy czasu) |

---

## Co zaimponuje jurorom

1. **Geolokalizacja** — "Użyj mojej lokalizacji" → natychmiast pokazuje najbliższą placówkę z odległością
2. **Automatyczny matching** — formularz wolontariusza sam dopasowuje do placówki na podstawie lokalizacji
3. **Pełna ścieżka usera** — nie tylko informuje, ale prowadzi do akcji (zgłoś się / szukaj pomocy)
4. **Fallback** — jeśli mbU nie działa w mieście, nie zostawia usera z niczym
5. **Animowane statystyki** — counter-up od 0 do wartości = natychmiastowy efekt emocjonalny
6. **Dane realne** — nie placeholder, ale prawdziwe 14 miast, prawdziwe statystyki z briefu
7. **AI asystent** — chatbot to cherry on top, ale nie jest core (więc MVP działa i bez niego)
8. **Startery rozmów** — losowe pytania z prawdziwych materiałów mbU = dowód na głębokie zrozumienie problemu
9. **Responsywność** — senior/rodzina może otworzyć na telefonie
10. **Design** — kolorystyka mbU (błękitny #00AEEF + biały + szary), ciepły, dostępny ton
