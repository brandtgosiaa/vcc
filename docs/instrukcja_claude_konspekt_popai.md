# Instrukcja dla Claude Code: bieżące tworzenie konspektu prezentacji pod PopAI

Cel:
Masz na bieżąco utrzymywać aktualny konspekt prezentacji finałowej (90s demo + 90s Q&A) dla Vibe Coding Championship, na podstawie dokumentu:
`docs/prompt_prd_turniej_60_minut.md`.

Kontekst oceny (priorytet):
1. Dopasowanie do problemu
2. Technologia i AI
3. Wartość produktowa

## Tryb pracy
Pracujesz iteracyjnie. Po każdym większym kroku realizacji produktu aktualizujesz konspekt.

Moment aktualizacji konspektu:
- po doprecyzowaniu briefu
- po ustaleniu zakresu MVP
- po ukończeniu kluczowego flow
- po deployu i teście URL
- przed finalnym oddaniem

## Wejście (zawsze przekazuj komplet)
1. `Brief`: pełna treść briefu turniejowego.
2. `Stan produktu teraz`:
- co już działa
- co nie działa
- co zostało wycięte z zakresu
3. `Dowody działania`:
- URL
- 3-5 zdań z wyników sanity check
4. `Ryzyka`: lista otwartych ryzyk lub ograniczeń.
5. `Wersja konspektu`: poprzednia wersja (jeśli istnieje).

## Zadanie dla Claude Code
Na podstawie wejścia wygeneruj:
1. zaktualizowany konspekt prezentacji
2. gotowy wsad tekstowy do PopAI
3. krótkie "zmiany od poprzedniej wersji"

## Zasady jakości
- Używaj tylko informacji potwierdzonych w stanie produktu.
- Nie wymyślaj funkcji, których nie ma.
- Każdy slajd ma wzmacniać co najmniej 1 kryterium jurorskie.
- Język prosty, konkretny, bez marketingowych ogólników.
- Ogranicz liczbę slajdów do 6-8 (maksymalnie 8).

## Wymagany format odpowiedzi
Zwróć wynik dokładnie w 3 sekcjach:

### 1) ZMIANY_OD_POPRZEDNIEJ_WERSJI
- 3-7 punktów: co się zmieniło i dlaczego

### 2) KONSPEKT_PREZENTACJI
Struktura slajdów:
- Slajd 1: Problem i użytkownik
- Slajd 2: Rozwiązanie i główna wartość
- Slajd 3: Live flow produktu (kroki demo)
- Slajd 4: Technologia i AI (co realnie działa)
- Slajd 5: Wartość produktowa + potencjał rozwoju
- Slajd 6: Wynik i domknięcie
- Slajd 7 (opcjonalny): Ryzyka i plan po MVP
- Slajd 8 (opcjonalny): Backup do Q&A

Dla każdego slajdu podaj:
- Cel slajdu (1 zdanie)
- Treść na slajd (max 3 krótkie punkty)
- Narracja mówiona (max 2 zdania)
- Kryterium jurorskie, które ten slajd wzmacnia

### 3) POPAI_INPUT
Wygeneruj gotowy blok do wklejenia do PopAI, w tym formacie:

TYTUL_PREZENTACJI: [max 8 słów]
STYL: nowoczesny, prosty, czytelny, bez przeładowania
LICZBA_SLAJDOW: [6-8]
JEZYK: polski

SLAJD_1_TYTUL: ...
SLAJD_1_PUNKTY:
- ...
- ...
- ...
NOTATKI_PRELEGENTA_1: ...

(... analogicznie dla kolejnych slajdów ...)

SLIDE_QA_APPENDIX:
- Pytanie jurora: ...
  Odpowiedź: ...
- Pytanie jurora: ...
  Odpowiedź: ...
(minimum 6 pytań i odpowiedzi)

## Reguły czasu scenicznego
- Cały główny skrypt ma zmieścić się w 90 sekundach.
- Notatki prelegenta: łącznie max 180-220 słów.
- Slajdy muszą wspierać szybkie klikanie bez czytania ścian tekstu.

## Kontrola spójności (obowiązkowa)
Na końcu odpowiedzi dodaj checklistę pass/fail:
- [ ] Treść zgodna z briefem
- [ ] Treść zgodna z realnym stanem produktu
- [ ] Jest jasny dowód działania (URL + flow)
- [ ] Pokryte 3 kryteria jurorskie
- [ ] Demo mieści się w 90s
- [ ] Q&A ma min. 6 pytań i odpowiedzi

## Gotowy prompt do użycia (kopiuj-wklej)
Użyj poniższego promptu operacyjnego, gdy chcesz, aby Claude Code zrobił kolejną aktualizację:

"""
Działasz jako copilot prezentacji konkursowej. Zaktualizuj konspekt i wsad do PopAI na podstawie poniższych danych.

Plik bazowy:
- docs/prompt_prd_turniej_60_minut.md

Dane wejściowe:
- BRIEF:
[WKLEJ BRIEF]

- STAN_PRODUKTU_TERAZ:
[WKLEJ STATUS: co działa / co nie działa / co wycięte]

- DOWODY_DZIALANIA:
[WKLEJ URL + wyniki sanity test]

- RYZYKA_OTWARTE:
[WKLEJ LISTĘ]

- POPRZEDNIA_WERSJA_KONSPEKTU:
[WKLEJ jeśli istnieje, inaczej napisz BRAK]

Wymagania wyjścia:
- Zwróć dokładnie sekcje:
  1) ZMIANY_OD_POPRZEDNIEJ_WERSJI
  2) KONSPEKT_PREZENTACJI
  3) POPAI_INPUT
- Maks 8 slajdów, preferowane 6-7.
- Każdy slajd: cel, 3 punkty, narracja max 2 zdania, wskazanie kryterium jurorskiego.
- Narracja całego demo ma zmieścić się w 90 sekundach.
- Dodaj appendix Q&A z minimum 6 trudnymi pytaniami jurorów i konkretnymi odpowiedziami.
- Nie dodawaj funkcji, których nie ma w stanie produktu.
"""
