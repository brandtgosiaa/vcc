# Wow Factory — Atlas Obecności (delta vs PRD bazowy)

Elementy wyróżniające do dodania, wyciągnięte z PRD (1).md.
Posortowane wg priorytetu implementacji na 60 min.

---

## 🟢 OBOWIĄZKOWO — zero ryzyka, duży efekt

### W6: Poprawione dane 14 miast mbU
Obecny PRD miał [ZAŁOŻENIE] z dużymi miastami. Prawdziwa lista z briefu:

```typescript
export const cities = [
  { name: "Warszawa",   lat: 52.2297, lng: 21.0122 },
  { name: "Poznań",     lat: 52.4064, lng: 16.9252 },
  { name: "Wrocław",    lat: 51.1079, lng: 17.0385 },
  { name: "Kraków",     lat: 50.0647, lng: 19.9450 },
  { name: "Łódź",       lat: 51.7592, lng: 19.4560 },
  { name: "Lublin",     lat: 51.2465, lng: 22.5684 },
  { name: "Katowice",   lat: 50.2649, lng: 19.0238 },
  { name: "Gniezno",    lat: 52.5348, lng: 17.5828 },
  { name: "Legionowo",  lat: 52.4003, lng: 20.9275 },
  { name: "Pruszków",   lat: 52.1707, lng: 20.8040 },
  { name: "Pabianice",  lat: 51.6643, lng: 19.3548 },
  { name: "Świdnik",    lat: 51.2198, lng: 22.6951 },
  { name: "Tarnów",     lat: 50.0121, lng: 20.9858 },
  { name: "Wałbrzych",  lat: 50.7714, lng: 16.2844 },
]
```

**Dlaczego ważne:** Gniezno, Legionowo, Pruszków, Pabianice, Świdnik, Tarnów, Wałbrzych zamiast Szczecin/Bydgoszcz/Toruń — pokazuje, że mbU dociera do mniejszych miast, nie tylko metropolii. To mocniejszy przekaz misji.

---

### W7: Rozbudowane statystyki w hero
Zamiast 2 liczb — 4 liczby z materiałów briefu. Układ 2×2 lub pozioma belka:

| Liczba | Opis | Źródło |
|---|---|---|
| 73% | seniorów mieszka samotnie | brief mbU |
| 62% | doświadcza izolacji społecznej | brief mbU |
| 48% | cierpi na brak towarzystwa | brief mbU |
| 13% | nigdy nie wychodzi z domu | brief mbU |

Plus nagłówkowa liczba: **10 000 000** seniorów w Polsce (60+).

**Implementacja:** rozszerz istniejący komponent hero — dodaj 2 dodatkowe kafelki stat.

---

### W4: Licznik wpływu mbU w footerze
Cztery animowane liczby pokazujące realną skalę działania organizacji:

```
1 100 wolontariuszy  |  1 030 seniorów  |  960 aktywnych par  |  100 000h odwiedzin/rok
```

**Implementacja:** copy-paste logiki count-up z hero, nowa sekcja przed stopką.
Czas: ~5 min.
CTA pod licznikiem: "Od Twojego zgłoszenia dzieli Cię 30 sekund → [Zostań wolontariuszem]"

---

## 🟡 WARTO — średnie ryzyko, wysoki efekt

### W3: Startery rozmów z losowaniem
Nowa sekcja w bazie wiedzy. Przycisk "Losuj pytanie" → animowany flip karty z pytaniem do rozmowy z seniorem.

**Źródło treści:** `docs/brief/codzienność-kontakt z seniorem/Wstepy-do-small-talkow.pdf` — gotowe pytania.

Przykładowe pytania (z briefu):
- "Jaki był najlepszy film, jaki Pani widziała?"
- "Czy pamięta Pani nauczycieli ze swojej szkoły? Którego najlepiej zapamiętała?"
- "Jakie było najpiękniejsze miejsce w Polsce, w którym Pani była?"
- "Co miłego wydarzyło się dzisiaj? Wczoraj?"
- "Jaka jest Pani ulubiona piosenka, którą lubi Pani nucić?"

Kategorie: `wspomnienia` / `humor` / `codzienność` / `marzenia`

**Implementacja:**
```typescript
const [currentCard, setCurrentCard] = useState(0)
const [isFlipping, setIsFlipping] = useState(false)

const handleShuffle = () => {
  setIsFlipping(true)
  setTimeout(() => {
    setCurrentCard(Math.floor(Math.random() * questions.length))
    setIsFlipping(false)
  }, 300)
}
```
CSS flip animation + Tailwind transition. Czas: ~8 min.

**Efekt demo:** wolontariusz przed wizytą klika i dostaje gotowy temat rozmowy — dowód że rozumiemy realne potrzeby użytkownika.

---

### W5: Ścieżka "Szukam wsparcia" z fallbackiem
Sekcja dla osób szukających pomocy dla seniora. Kluczowy element: **co jeśli mbU nie działa w mieście?**

```
Jeśli miasto = jedno z 14 → pokaż kontakt lokalny mbU
Jeśli miasto poza listą  → pokaż alternatywy:
  • Telefon Zaufania dla Dorosłych: 116 123 (bezpłatny, 24h)
  • MOPS w Twoim mieście (link do wyszukiwarki)
  • Caritas Polska — wolontariat senioralny
  • pomagamseniorowi.pl
```

**Implementacja:** statyczna logika warunkowa — proste `includes()` na liście miast. Czas: ~5 min.

**Efekt demo:** pokazuje dojrzałość rozwiązania — "myśleliśmy o użytkowniku, nie tylko o mbU". Silny argument dla jury w kryterium "Wartość produktowa".

---

## 🔴 JEŚLI ZOSTANIE CZAS — wysokie ryzyko, wow efekt

### W1: Geolokalizacja przeglądarki
Przycisk "📍 Użyj mojej lokalizacji" → `navigator.geolocation.getCurrentPosition()` → oblicz odległość Haversine do każdego z 14 miast → podświetl najbliższy pin + pokaż odległość w km.

```typescript
const haversine = (lat1: number, lng1: number, lat2: number, lng2: number) => {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = Math.sin(dLat/2)**2 +
    Math.cos(lat1 * Math.PI/180) * Math.cos(lat2 * Math.PI/180) * Math.sin(dLng/2)**2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
}
```

**Czas:** ~10 min. **Ryzyko:** browser permission dialog może zaskoczyć podczas demo — przetestuj wcześniej.
**Efekt:** natychmiastowy wow — mapa "wie" gdzie jesteś.

---

### W2: Formularz wolontariusza z auto-matchingiem
Multi-step form (3 kroki) + automatyczne przypisanie do najbliższej placówki + success screen.

**Krok 1:** Imię, email, miasto (+ opcja geolokalizacji)
**Krok 2:** Dostępność (ile czasu, forma kontaktu, dni tygodnia)
**Krok 3:** Motywacja (textarea) + zgoda RODO

**Po wysłaniu:**
- Dane w `localStorage` (demo) — zero Supabase
- Success screen: "Twoje zgłoszenie trafiło do mbU [MIASTO]"
- 3 linki do bazy wiedzy (retention: "Przygotuj się do wolontariatu")
- Przycisk "Udostępnij znajomym" (Web Share API lub fallback clipboard)

**Czas:** ~15–20 min. Użyj React Hook Form + Zod dla walidacji.
**Ryzyko:** to jest największy moduł — implementuj tylko jeśli reszta gotowa przed min. 45.

---

## Podsumowanie priorytetów

```
Czas 0–8 min   → W6: popraw dane miast (obowiązkowo, przed startem kodu)
Czas 8–20 min  → W7: rozbudowany hero ze statystykami
Czas 20–38 min → mapa (jak w PRD)
Czas 38–45 min → W4: licznik footera + W5: fallback "Szukam wsparcia"
Czas 45–50 min → W3: startery rozmów (losowanie)
Czas 50–60 min → deploy + testy; jeśli szybko → W1: geolokalizacja
Bonus          → W2: formularz (tylko jeśli deploy gotowy przed min. 55)
```

---

*Źródło: PRD (1).md — dodatkowe wireframe'y i wow factory dla Atlas Obecności*
