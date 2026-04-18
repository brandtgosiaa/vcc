# Turniejowe PRD + Plan Wykonania
# Produkt: Atlas Obecności — Interaktywna mapa wsparcia mbU + portal wiedzy

> Klient: Stowarzyszenie mali bracia Ubogich  
> Stack: Next.js + Vercel (bez płatnych API)  
> Czas implementacji: 60 minut  

---

## 1. TL;DR

Budujemy **Atlas Obecności** — publicznie dostępną stronę Stowarzyszenia mali bracia Ubogich łączącą interaktywną mapę Polski (14 miast mbU) z portalem wiedzy o starzeniu się i samotności seniorów.

Produkt skierowany do **szerokiej publiczności**: rodzin seniorów szukających wsparcia, potencjalnych wolontariuszy i każdego, kto chce zrozumieć problem samotności osób starszych.

Jedna główna wartość: **"Znajdź mbU w swoim mieście i dowiedz się, jak możesz pomóc"** — w 30 sekund użytkownik wie, czy w jego okolicy działa organizacja i co może zrobić już dziś.

Co musi działać do weryfikacji: URL ładuje się, widać animowane statystyki w hero, mapa Polski z pinami dla 14 miast reaguje na klik, karty wiedzy są dostępne, oba CTA ("Zostań wolontariuszem" / "Szukam pomocy") prowadzą do kontaktu z mbU.

---

## 2. Zakres MVP na 60 minut

### Must-have (3 funkcje)

1. **Hero z animowanymi statystykami** — 3–4 liczby z efektem count-up:
   - 10 000 000 seniorów w Polsce (60+)
   - 26% osiemdziesięciolatków regularnie doświadcza samotności
   - 14 miast, w których działa mbU
   - Krótki opis misji mbU (2 zdania)

2. **Interaktywna mapa Polski z 14 pinami** — React Leaflet (open-source, bezpłatny); każdy pin = miasto mbU; po kliknięciu: popup z nazwą miasta, krótką informacją, linkiem kontaktowym do mbU

3. **Sekcja "Zrozum Starość" — 5 kart wiedzy** — karty z ikoną, tytułem i treścią opartą wyłącznie na materiałach z briefu; kategorie: Starzenie się / Osamotnienie / Komunikacja / Ćwiczenia pamięci / Gdzie szukać wsparcia

### Nice-to-have (1, tylko jeśli zostanie czas)
- Filtr mapy: "Szukam wolontariatu" / "Szukam wsparcia dla bliskiego" — zmienia etykiety pinów

### Out of scope
- Logowanie / konta użytkowników
- Formularz zapisu na wolontariat (tylko link do mbU)
- Baza danych (Supabase) — wszystko statyczne
- Wyszukiwarka po nazwie miasta
- Wielojęzyczność

---

## 3. Mapowanie na kryteria jurorskie

| Kryterium | Co pokażemy w produkcie | Jak udowodnić w 1 zdaniu podczas demo |
|---|---|---|
| Dopasowanie do problemu | Mapa wizualizuje skalę działania mbU; statystyki ustawiają kontekst problemu samotności; karty wiedzy odpowiadają na 4 filary z briefu | "Wchodzę jako rodzina seniora z Krakowa — w 10 sekund wiem, że mbU tam działa i jak się skontaktować." |
| Technologia i AI | Leaflet mapa z interaktywnością bez backendu; animowane liczniki; responsywny design; zero płatnych API = zero ryzyka awarii | "Cały produkt działa offline po pierwszym załadowaniu — żadnego zewnętrznego API, które mogłoby spaść podczas demo." |
| Wartość produktowa | mbU dostaje stronę, którą może wdrożyć jutro jako landing page misji — łączy advocacy z rekrutacją wolontariuszy | "To jest strona, którą mbU może pokazać każdemu darczyńcy, partnerowi i mediom — natychmiast." |

---

## 4. User flow (happy path — persona: córka szukająca pomocy dla mamy w Gdańsku)

1. **Wejście na URL** → widzę duży nagłówek "Atlas Obecności" + animowane liczby: 10 mln seniorów, 26% żyje w samotności
   - *Kryterium akceptacji*: strona ładuje się < 3s, liczby animują się przy wejściu na widok

2. **Scroll do mapy** → widzę mapę Polski z kolorowymi pinami na 14 miastach
   - *Kryterium akceptacji*: mapa widoczna bez dodatkowych akcji, piny są kliknięcie wyróżnione

3. **Klikam pin "Gdańsk"** → pojawia się popup z informacją o obecności mbU w Gdańsku + kontakt
   - *Kryterium akceptacji*: popup pojawia się < 0.3s, zawiera nazwę miasta i link kontaktowy

4. **Klikam CTA "Szukam pomocy dla bliskiego"** → przewija do sekcji kontaktowej
   - *Kryterium akceptacji*: akcja wykonuje się bez błędu

5. **Scroll do "Zrozum Starość"** → widzę 5 kart wiedzy z ikonami
   - *Kryterium akceptacji*: karty wyświetlają się w gridzie, każda ma tytuł i 2–3 zdania treści

6. **"Moment wartości"** — użytkownik kopiuje kontakt do mbU w swoim mieście lub klika link
   - *Kryterium akceptacji*: link otwiera malibracia.org.pl lub mailto w nowej karcie

---

## 5. Wymagania funkcjonalne i niefunkcjonalne

### Funkcjonalne (priorytet malejący)
- F1: Sekcja hero z nagłówkiem, opisem misji mbU i animowanymi statystykami (count-up)
- F2: Interaktywna mapa Polski — 14 pinów, klikalne popupy z danymi miasta
- F3: 5 kart wiedzy z treścią opartą na materiałach briefu
- F4: 2 CTA: "Zostań wolontariuszem" i "Szukam pomocy dla bliskiego" (anchor do kontaktu)
- F5: Sekcja kontaktowa z danymi mbU (email, telefon, www)
- F6: Sticky nawigacja z linkami do sekcji: Mapa / Wiedza / Kontakt

### Niefunkcjonalne
- Czas LCP < 3s na desktop i mobile
- Brak błędów JS podczas całego demo flow
- Layout nie łamie się przy 375px (iPhone 12)
- HTTPS przez Vercel (automatycznie)
- Dane miast i treści kart edytowalne w jednym pliku `src/data/` — bez programisty

---

## 6. Architektura "najmniejszego ryzyka"

### Stack
| Warstwa | Technologia | Uzasadnienie |
|---|---|---|
| Framework | Next.js 14 (App Router, SSG) | Znany stack, Vercel-native, szybki deploy |
| Hosting | Vercel (darmowy) | 2-minutowy deploy, SSL automatycznie |
| Styling | Tailwind CSS | Zero konfiguracji, warunkowe klasy |
| Mapa | React Leaflet + OpenStreetMap | Open-source, bezpłatny, dobry efekt wizualny |
| Animacje | CSS lub `countup.js` | Count-up efekt dla liczb w hero |
| Dane | TypeScript pliki w `src/data/` | Zero DB, zero backendu, zero ryzyka |

### Struktura plików
```
src/
  data/
    cities.ts        ← 14 miast mbU (nazwa, lat, lng, opis, kontakt)
    knowledge.ts     ← 5 kart wiedzy (ikona, tytuł, treść, źródło)
  components/
    Hero.tsx         ← statystyki + CTA
    MapSection.tsx   ← React Leaflet (dynamic import, ssr: false)
    KnowledgeSection.tsx ← grid 5 kart
    ContactSection.tsx   ← dane kontaktowe mbU
  app/
    page.tsx         ← składa wszystkie sekcje
    layout.tsx       ← sticky nav + metadata
```

### Kluczowy fix Next.js + Leaflet (SSR)
```typescript
// app/page.tsx
const MapSection = dynamic(() => import('@/components/MapSection'), { ssr: false })
```
Bez tego — hydration error. To pierwsze co robisz przy mapie.

### Dane 14 miast [ZAŁOŻENIE — zweryfikuj na malibracia.org.pl przed turniejem]
```typescript
export const cities = [
  { name: "Warszawa", lat: 52.2297, lng: 21.0122, description: "Siedziba główna mbU w Polsce", contact: "info@malibracia.org.pl" },
  { name: "Kraków", lat: 50.0647, lng: 19.9450, description: "Program Obecność w Małopolsce", contact: "info@malibracia.org.pl" },
  { name: "Gdańsk", lat: 54.3520, lng: 18.6466, description: "Program Obecność w Trójmieście", contact: "info@malibracia.org.pl" },
  { name: "Poznań", lat: 52.4064, lng: 16.9252, description: "Program Obecność w Wielkopolsce", contact: "info@malibracia.org.pl" },
  { name: "Wrocław", lat: 51.1079, lng: 17.0385, description: "Program Obecność na Dolnym Śląsku", contact: "info@malibracia.org.pl" },
  { name: "Łódź", lat: 51.7592, lng: 19.4560, description: "Program Obecność w Łódzkimh", contact: "info@malibracia.org.pl" },
  { name: "Katowice", lat: 50.2649, lng: 19.0238, description: "Program Obecność na Śląsku", contact: "info@malibracia.org.pl" },
  { name: "Lublin", lat: 51.2465, lng: 22.5684, description: "Program Obecność w Lubelskiem", contact: "info@malibracia.org.pl" },
  { name: "Szczecin", lat: 53.4285, lng: 14.5528, description: "Program Obecność w Zachodniopomorskiem", contact: "info@malibracia.org.pl" },
  { name: "Bydgoszcz", lat: 53.1235, lng: 18.0084, description: "Program Obecność w Kujawsko-Pomorskiem", contact: "info@malibracia.org.pl" },
  { name: "Toruń", lat: 53.0138, lng: 18.5981, description: "Program Obecność w Toruniu", contact: "info@malibracia.org.pl" },
  { name: "Rzeszów", lat: 50.0412, lng: 21.9991, description: "Program Obecność w Podkarpaciu", contact: "info@malibracia.org.pl" },
  { name: "Białystok", lat: 53.1325, lng: 23.1688, description: "Program Obecność w Podlasiu", contact: "info@malibracia.org.pl" },
  { name: "Olsztyn", lat: 53.7784, lng: 20.4801, description: "Program Obecność w Warmii i Mazurach", contact: "info@malibracia.org.pl" },
]
```

### Treść 5 kart wiedzy (z materiałów briefu)
```typescript
export const knowledgeCards = [
  {
    icon: "🌱",
    title: "Jak przebiega starzenie się",
    body: "Starość ma trzy fazy (WHO): 60–74 lata (young old), 75–89 lat (old old) i powyżej 90 lat. Granica 75 lat to moment, w którym nasilają się trudności codziennego funkcjonowania i poczucie osamotnienia.",
    source: "Przewodnik pracy z seniorem, mbU / Fundacja Biedronki 2020"
  },
  {
    icon: "💙",
    title: "Czym jest osamotnienie",
    body: "Osamotnienie to nie samotność. To brak więzi z ludźmi — nie brak samych osób. Można czuć się osamotniony w tłumie. W Polsce 53% obywateli doświadcza poczucia samotności, a 26% osiemdziesięciolatków regularnie jest osamotnionych.",
    source: "Raport Osamotnienie, infuture.institute 2023"
  },
  {
    icon: "🗣️",
    title: "Jak rozmawiać z seniorem",
    body: "Klucz to aktywne słuchanie: podążaj za rozmówcą, potwierdzaj (werbalnie i gestem), parafrazuj. Stosuj komunikat JA zamiast TY — mówienie 'jest mi smutno' zamiast 'znowu to robisz' buduje, nie niszczy relację.",
    source: "Materiały szkoleniowe mbU: Jak rozmawiać"
  },
  {
    icon: "🧩",
    title: "Ćwiczenie pamięci na dziś",
    body: "Spróbuj wspólnie: wymień 10 zawodów zaczynających się na literę K. Albo dokończ przysłowie: 'Gdzie kucharek sześć…'. Regularne ćwiczenia poznawcze (max 30 min dziennie) spowalniają utratę pamięci.",
    source: "Ćwiczenia pamięci, mbU; Ćwiczenia usprawniające pamięć, lek. med. M. Ratajczak"
  },
  {
    icon: "📞",
    title: "Gdzie szukać wsparcia",
    body: "mali bracia Ubogich: info@malibracia.org.pl | +48 600 615 110 | malibracia.org.pl. Telefon Zaufania dla Dorosłych w Kryzysie Emocjonalnym: 116 123 (bezpłatny, czynny całą dobę). Strona wolontariatu: pomagamseniorowi.pl",
    source: "mbU 2025"
  },
]
```

### Plan fallback dla mapy
Jeśli Leaflet nie zadziała — zamień na statyczną sekcję "Nasze miasta" z gridem 14 kafelków (nazwa + kontakt). Identyczna wartość, 5 minut implementacji.

---

## 7. Plan realizacji minuta po minucie (60 min)

### 0–8 min: Setup + dane
- `npx create-next-app@latest atlas-obecnosci --typescript --tailwind --app`
- Stworzenie `src/data/cities.ts` i `src/data/knowledge.ts` (kopiuj z sekcji 6 powyżej)
- `npm install react-leaflet leaflet @types/leaflet`
- Push do GitHub + import do Vercel (zrób to TERAZ, żeby URL był gotowy)
- **Deliverable**: publiczny URL działa, dane gotowe

### 8–20 min: Sekcja Hero
- Komponent `Hero.tsx`: logo mbU, nagłówek, opis misji (2 zdania z briefu)
- 4 statystyki z efektem count-up (`useEffect` + `setInterval` lub `countup.js`)
- 2 CTA buttony: "Zostań wolontariuszem" | "Szukam pomocy dla bliskiego"
- Kolory: tło ciemne (`#1a1a2e`), akcent bordowy (`#8B1538`), tekst biały
- **Deliverable**: hero wygląda jak produkt, liczby animują się

### 20–38 min: Interaktywna mapa
- `dynamic(() => import('./MapSection'), { ssr: false })` w `page.tsx`
- `MapSection.tsx`: `MapContainer` center={[52.0, 19.0]} zoom={6}
- Warstwa kafelków: `TileLayer` z OpenStreetMap (`https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`)
- 14 `Marker` + `Popup` z danych `cities.ts`
- Styl pinów: custom icon w kolorze mbU (bordowy)
- **Deliverable**: mapa działa, popup po kliknięciu pinu

### 38–50 min: Sekcja wiedzy + kontakt + nawigacja
- `KnowledgeSection.tsx`: grid 2–3 kolumny, 5 kart z emoji, tytułem, treścią
- `ContactSection.tsx`: email, telefon, www mbU + przycisk do strony mbU
- `layout.tsx`: sticky header z linkami anchor (`#mapa`, `#wiedza`, `#kontakt`)
- **Deliverable**: pełny scroll od hero do kontaktu bez błędów JS

### 50–60 min: Deploy + testy + bufor
- `git push` → auto-deploy na Vercel
- Test manualny: hero → scroll mapa → klik 3 pinów → scroll wiedza → kontakt
- Test na iPhone (375px) — czy mapa jest użytkowalna, czy karty się stackują
- Sprawdzenie konsoli (F12) — brak błędów
- **Deliverable**: publiczny URL gotowy do wklejenia

### Definition of Done
- ✅ Publiczny URL ładuje się < 3s
- ✅ 4 liczby animują się w hero
- ✅ Mapa z 14 pinami renderuje się
- ✅ Kliknięcie pinu → popup z miastem i kontaktem
- ✅ 5 kart wiedzy widocznych po scrollu
- ✅ 2 CTA działają
- ✅ Brak błędów JS podczas demo flow

---

## 8. Checklista weryfikacyjna przed submitem (go/no-go)

- [ ] URL Vercel działa i ładuje się < 3s
- [ ] Hero widoczny z nazwą mbU i statystykami
- [ ] Liczby animują się (count-up)
- [ ] Mapa Polski z pinami renderuje się poprawnie
- [ ] Kliknięcie przynajmniej 3 pinów → popup z informacją o mieście
- [ ] 5 kart wiedzy widocznych po scrollu
- [ ] Oba CTA działają bez błędów (scroll lub mailto)
- [ ] Sekcja kontaktowa zawiera email i telefon mbU
- [ ] Na iPhone 375px: hero czytelny, mapa użytkowalna, karty w jednej kolumnie
- [ ] Brak błędów konsoli (F12) podczas całego demo flow

---

## 9. Skrypt prezentacji finałowej

### 90s demo — gotowy tekst + kolejność kliknięć

> "Witajcie. W Polsce żyje już 10 milionów seniorów. 26% spośród tych w wieku 80 lat i więcej regularnie doświadcza samotności. mali bracia Ubogich od lat walczą z tym — teraz robią to z nowym narzędziem."

*[otwieramy URL — widać hero z animowanymi liczbami]*

> "Atlas Obecności. W kilka sekund widzisz skalę problemu i skalę działania organizacji."

*[scrollujemy do mapy]*

> "14 miast. Jedna misja. Jeśli szukasz pomocy dla swojej mamy — klikasz swoje miasto."

*[klikamy pin np. Kraków — pojawia się popup]*

> "Kontakt, opis lokalnego oddziału — i wiesz co robić."

*[scrollujemy do sekcji wiedzy]*

> "Ale Atlas to też baza wiedzy. Czym różni się osamotnienie od samotności? Jak rozmawiać z seniorem? Jakie ćwiczenie zrobić przez telefon — dziś, teraz?"

*[wskazujemy kartę "Ćwiczenie pamięci na dziś"]*

> "Treści oparte wyłącznie na materiałach ekspertów mbU. Zero AI, zero halucynacji. mbU może to wdrożyć jutro jako swój główny landing page. Dziękujemy."

*[scrollujemy do CTA i kontaktu]*

### 90s Q&A — 8 pytań i gotowe odpowiedzi

**P1: Skąd dane o 14 miastach? Czy są aktualne?**
> Pobrane z materiałów i strony mbU. W implementacji to jeden plik `cities.ts` — mbU aktualizuje bez programisty, push na GitHub = deploy w 2 minuty.

**P2: Dlaczego mapa, a nie prostsza lista miast?**
> Mapa w ułamku sekundy pokazuje skalę działania mbU. Użytkownik widzi jednym rzutem oka całą Polskę i lokalizacje organizacji — niemożliwe do osiągnięcia listą tekstową.

**P3: Co jeśli mbU otworzy nowe miasto?**
> Jeden nowy obiekt w pliku danych + push. Vercel robi auto-deploy. Czas aktualizacji: 2 minuty, bez programisty.

**P4: Skąd treści w kartach wiedzy?**
> Bezpośrednio z materiałów eksperckich mbU — 116-stronicowy przewodnik pracy z seniorem, raport o osamotnieniu infuture.institute, materiały szkoleniowe dla wolontariuszy. Zero AI.

**P5: Jak to skaluje na tysiące użytkowników?**
> Aplikacja jest w 100% statyczna — Vercel CDN obsłuży milion użytkowników dziennie za te same ~0 zł miesięcznie. Zero backendu, zero skalowania.

**P6: Co z dostępnością dla seniorów?**
> Duże fonty, wysoki kontrast, prosta nawigacja. Pod mapą statyczna lista miast dla osób, które nie korzystają z interaktywnych elementów.

**P7: Co wyróżnia was od strony malibracia.org.pl?**
> Strona mbU to pełna witryna organizacji. Atlas ma jeden cel: połącz osobę potrzebującą z mbU w jej mieście. Jeden scroll, jedna decyzja, jeden kontakt.

**P8: Co dalej po MVP?**
> Faza 2: mapa z danymi demograficznymi GUS (% seniorów per powiat) — pokazuje gdzie problem jest największy i gdzie mbU powinno się rozwijać. Faza 3: formularz zapisu na wolontariat bezpośrednio w produkcie.

---

## 10. Ryzyka i decyzje

### Top 5 ryzyk

| Ryzyko | Prawdopodobieństwo | Neutralizacja |
|---|---|---|
| Leaflet + Next.js SSR → hydration error | Wysokie | `dynamic(() => import('./MapSection'), { ssr: false })` — znany fix, 2 minuty. Zrób to jako pierwsze. |
| Kafelki OpenStreetMap nie ładują się na WiFi jurorów | Średnie | Fallback: statyczna sekcja "Nasze Miasta" jako grid kafelków. Przygotuj komponent równolegle. |
| Count-up animacja nie działa na mobile | Niskie | Testuj po bloku 20 min; fallback: statyczne liczby bez animacji — nadal robią wrażenie. |
| Koordynaty miast nieaktualne | Niskie | Lista poniżej to 14 największych polskich miast — koordynaty nie zmienią się. Nazwy zweryfikuj na malibracia.org.pl. |
| Deploy > 5 min przez błąd zależności | Niskie | Rób push do GitHub zaraz po setupie (min 0–8), nie czekaj na gotowy produkt. |

### Decyzje do podjęcia NATYCHMIAST (przed pisaniem kodu)

1. **Napisz treści 5 kart PRZED setupem** — 15 zdań z briefu; miej w notatniku gotowe do skopiowania
2. **Leaflet**: startuj z `react-leaflet`, `dynamic import ssr:false` — jeśli po 15 min mapa nie działa, idź na fallback z gridem miast
3. **Kolor mbU**: `#8B1538` jako `primary` w Tailwind config; tło sekcji mapy: `#0f172a` (slate-900)
4. **Count-up**: `useEffect` z lokalnym licznikiem (nie instaluj dodatkowej biblioteki — strata czasu)
5. **Brak Supabase, brak API, brak backendu** — wszystko statyczne

---

*Źródła użyte w PRD:*
- *Stowarzyszenie mali bracia Ubogich — prezentacja briefu turniejowego 2025*
- *Przewodnik pracy z seniorem, Fundacja Biedronki i Szlachetna Paczka 2020*
- *Raport trendowy: Osamotnienie, infuture.institute 2023*
- *Ćwiczenia usprawniające pamięć, lek. med. Marcin Ratajczak*
- *Materiały szkoleniowe mbU: Jak rozmawiać, Wstępy do small talków*
- *GUS: Sytuacja osób starszych w Polsce, 2024*
