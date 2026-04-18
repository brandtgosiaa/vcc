# PRD Turniejowe (60 min): Atlas Obecności

## 1) TL;DR
Budujemy landing + mini-portal wiedzy „Atlas Obecności” dla inicjatywy mbU. Użytkownik widzi skalę problemu samotności seniorów, może kliknąć miasta wsparcia na mapie Polski i przejść do praktycznych treści edukacyjnych. MVP ma udowodnić 3 rzeczy: dopasowanie do problemu, realne użycie technologii oraz wartość produktową. Kluczowy flow: wejście na URL -> zrozumienie skali problemu -> znalezienie punktu wsparcia -> zdobycie wiedzy -> kliknięcie CTA. Wersja konkursowa opiera się na danych mockowanych, jasno oznaczonych jako demonstracyjne. Priorytetem jest stabilność, czytelna narracja i gotowość do demo w 90 sekund.

## 2) Zakres MVP na 60 minut
### Must-have (max 3)
1. Hero z 3-4 statystykami i prostą animacją liczników.
2. Interaktywna mapa Polski z 14 punktami mbU (mock data) i panelem szczegółów po kliknięciu.
3. Sekcja „Zrozum Starość” z 4-6 kartami wiedzy + podwójne CTA.

### Nice-to-have (max 1)
1. Prosty filtr kart wiedzy (np. „Komunikacja”, „Pamięć”, „Wsparcie”) lub wyszukiwarka miast.

### Out of scope
1. Logowanie i profile użytkowników.
2. Prawdziwe geokodowanie i dane realtime.
3. Formularze leadowe zapisujące do CRM.
4. Zaawansowana analityka i A/B testy.

## 3) Mapowanie na kryteria jurorskie
| Kryterium | Co pokażemy w produkcie | Jak udowodnić w demo |
|---|---|---|
| Dopasowanie do problemu | Statystyki samotności + edukacja + lokalna mapa wsparcia | „To narzędzie przechodzi od skali problemu do konkretnego miejsca pomocy w 2 kliknięciach.” |
| Technologia i AI | Next.js + komponentowa architektura, mock data ready, szybki deploy Vercel | „W 60 minut dostarczamy działający, responsywny produkt gotowy do podpięcia realnych źródeł danych.” |
| Wartość produktowa | Intuicyjny flow: świadomość -> lokalizacja wsparcia -> wiedza -> CTA | „Użytkownik od razu wie, gdzie szukać pomocy i jak rozmawiać z seniorem.” |

## 4) User flow (happy path)
1. Użytkownik otwiera URL aplikacji.
- Kryterium akceptacji: Hero i statystyki renderują się <2s na standardowym łączu.
2. Przewija do mapy i klika najbliższe miasto.
- Kryterium akceptacji: Po kliknięciu pinu otwiera się panel z nazwą miasta, opisem i kontaktem.
3. Odczytuje lokalne informacje o wsparciu.
- Kryterium akceptacji: Dane panelu zmieniają się zgodnie z wybranym pinem.
4. Przechodzi do sekcji „Zrozum Starość”.
- Kryterium akceptacji: Widać minimum 4 karty wiedzy.
5. Otwiera kartę „Jak komunikować się z seniorem”.
- Kryterium akceptacji: Karta zawiera 3 konkretne wskazówki do użycia od razu.
6. Klika CTA „Zostań wolontariuszem” lub „Szukam pomocy dla bliskiego”.
- Kryterium akceptacji: CTA prowadzi do działającej sekcji/strony docelowej (może być placeholder).

## 5) Wymagania funkcjonalne i niefunkcjonalne
### Funkcjonalne
1. System wyświetla sekcję hero z licznikami i krótkim opisem inicjatywy mbU.
2. System wyświetla mapę Polski z 14 aktywnymi punktami.
3. System obsługuje kliknięcie punktu i renderuje panel szczegółów.
4. System wyświetla 4-6 kart wiedzy o starzeniu i samotności.
5. System udostępnia dwa CTA: wolontariat oraz wsparcie dla bliskiego.
6. System działa w wersji desktop i mobile.

### Niefunkcjonalne
1. Brak crashy i błędów blokujących flow (P0).
2. Responsywność: poprawny układ dla >=360px szerokości.
3. Dostępność podstawowa: kontrast, nagłówki semantyczne, alt/aria dla klikalnych elementów.
4. Wydajność MVP: pierwsze istotne treści widoczne w <=2s (lokalny test orientacyjny).

## 6) Architektura „najmniejszego ryzyka”
### Stack
- Frontend: Next.js (App Router), TypeScript.
- Styling: Tailwind CSS (szybkość dostarczenia).
- Deploy: Vercel.
- Dane: lokalny plik `mockData` + opcjonalnie Supabase na później.

### Podział odpowiedzialności
- Frontend: layout, komponenty, animacje liczników, interakcje mapy.
- Backend: brak krytycznego backendu w MVP (minimalizacja ryzyka).
- Baza: [ZAŁOŻENIE] mock JSON w repo; migracja do Supabase po konkursie.

### AI / automatyzacja
- AI użyte do szybkiej iteracji copy i struktury kart wiedzy.
- AI nie jest runtime dependency krytyczną dla działania strony.

### Fallback
- Jeśli mapa interaktywna nie wyjdzie: lista 14 miast jako akordeon (bez utraty core value).
- Jeśli animacje liczników zawiodą: statyczne wartości.

## 7) Plan realizacji minuta po minucie (60 min)
### 0-10 min
- Setup repo/projektu, podstawowy layout strony, sekcje placeholder.
- Deliverable: działający skeleton na local + pierwszy commit.

### 10-25 min
- Hero + statystyki (mock data) + animowane liczniki.
- Deliverable: gotowa sekcja hero zgodna z briefem.

### 25-40 min
- Mapa z 14 punktami i panelem szczegółów po kliknięciu.
- Deliverable: interaktywna sekcja „Znajdź wsparcie”.

### 40-50 min
- Sekcja „Zrozum Starość” + 4-6 kart wiedzy + CTA.
- Deliverable: kompletny flow użytkownika od problemu do akcji.

### 50-60 min
- QA, poprawki responsywności, deploy na Vercel, sanity test.
- Deliverable: publiczny URL + gotowość do demo.

### Definition of Done
1. URL publiczny działa i ładuje stronę.
2. Widoczne 4 sekcje: Hero, Mapa, Wiedza, CTA.
3. Kliknięcie pinu mapy działa bez błędu.
4. Co najmniej 1 CTA prowadzi do działającego celu.

## 8) Checklista weryfikacyjna przed submitem (go/no-go)
- [ ] URL działa publicznie bez logowania.
- [ ] UI odpowiada briefowi „Atlas Obecności”.
- [ ] Mapa ma 14 punktów i klikalny panel danych.
- [ ] Sekcja wiedzy ma min. 4 karty.
- [ ] CTA są widoczne i klikalne.
- [ ] Widok mobile i desktop przechodzi szybki test.
- [ ] Brak błędu krytycznego w konsoli podczas demo flow.

## 9) Skrypt prezentacji finałowej
### 90s Demo (tekst + kliknięcia)
1. „To Atlas Obecności mbU, który łączy skalę problemu samotności seniorów z konkretną pomocą lokalną.”
2. (Scroll hero) „Tu pokazujemy najważniejsze dane i kontekst społeczny.”
3. (Klik na mapie) „Wybieram miasto i od razu widzę lokalne informacje oraz kontakt.”
4. (Przejście do kart) „W sekcji wiedzy użytkownik dostaje gotowe wskazówki: komunikacja, osamotnienie, ćwiczenia pamięci.”
5. (Klik CTA) „Kończymy działaniem: wolontariat albo wsparcie dla bliskiego.”
6. „W 60 minut dowieźliśmy działający produkt gotowy do rozszerzenia o realne dane i formularze.”

### 90s Q&A - 8 trudnych pytań i odpowiedzi
1. P: Dlaczego mock data?
   O: Priorytetem konkursowym było dowiezienie stabilnego flow; struktura danych jest gotowa do podmiany 1:1 na dane realne.
2. P: Co jest największą wartością dla użytkownika?
   O: Skrócenie drogi od „widzę problem” do „wiem gdzie i jak uzyskać wsparcie”.
3. P: Jak to skalować?
   O: Dodajemy kolejne miasta, realne rekordy z bazy i formularze zgłoszeń.
4. P: Co z dostępnością seniorów?
   O: Duży kontrast, czytelna typografia, prosty układ sekcji i mało kroków do celu.
5. P: Jak mierzyć sukces?
   O: CTR CTA, kliknięcia pinów, czas w sekcji wiedzy, ukończony flow do kontaktu.
6. P: Dlaczego to nie jest tylko landing?
   O: Jest interaktywna warstwa użytkowa: lokalizacja wsparcia + konkretna edukacja do działania.
7. P: Co, jeśli mapa się nie załaduje?
   O: Mamy fallback: lista miast i dane kontaktowe bez zależności od komponentu mapy.
8. P: Jakie kolejne funkcje po MVP?
   O: Formularz zgłoszeń, panel partnerów lokalnych i personalizowane rekomendacje treści.

## 10) Ryzyka i decyzje
### Top 5 ryzyk
1. Ryzyko: Zbyt skomplikowana implementacja mapy w 60 min.
- Mitigacja: prosty komponent SVG/klikalna lista fallback.
2. Ryzyko: Przeciążenie treścią edukacyjną.
- Mitigacja: tylko 4-6 kart, każda max 3 bullet points.
3. Ryzyko: Problemy z deployem tuż przed końcem.
- Mitigacja: commit i pierwszy deploy najpóźniej do 45 min.
4. Ryzyko: Brak czasu na poprawki mobile.
- Mitigacja: mobile-first dla głównych sekcji, szybki test na 360px.
5. Ryzyko: Rozbieżność narracji demo vs stan produktu.
- Mitigacja: skrypt demo oparty wyłącznie na działających elementach.

### Decyzje do natychmiastowego zatwierdzenia
1. Używamy mock data jako oficjalnej wersji konkursowej.
2. Ograniczamy MVP do 3 funkcji must-have.
3. Rezygnujemy z auth i zaawansowanych formularzy.
4. Deployujemy jak najszybciej na Vercel i iterujemy na live preview.
5. Demo opieramy na jednym, niezawodnym happy path.
