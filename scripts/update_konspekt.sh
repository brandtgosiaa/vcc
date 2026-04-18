#!/bin/bash
# Agent auto-aktualizacji konspektu prezentacji
# Wywoływany przez hook PostToolUse po każdej edycji/zapisie pliku w projekcie

PROJ="/Users/gosia/Desktop/vcc"
OUTPUT="$PROJ/docs/konspekt_prezentacji.md"
INSTRUKCJA="$PROJ/docs/instrukcja_claude_konspekt_popai.md"
PRD="$PROJ/docs/prompt_prd_turniej_60_minut.md"
LOCK_FILE="/tmp/update_konspekt.lock"

# Guard: nie uruchamiaj jeśli właśnie edytowany jest sam konspekt (zapobiega pętli)
CHANGED_FILE="${CLAUDE_TOOL_INPUT:-}"
if [[ "$CHANGED_FILE" == *"konspekt_prezentacji"* ]]; then
  exit 0
fi

# Guard: nie uruchamiaj równolegle (debounce)
if [ -f "$LOCK_FILE" ]; then
  exit 0
fi
touch "$LOCK_FILE"
trap 'rm -f "$LOCK_FILE"' EXIT

# Zbierz stan produktu — pliki kodu
CODE_FILES=$(find "$PROJ" -type f \
  \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" \
     -o -name "*.py" -o -name "*.sql" -o -name "*.css" \) \
  ! -path "*/node_modules/*" ! -path "*/.next/*" ! -path "*/.git/*" \
  2>/dev/null | sed "s|$PROJ/||" | sort | head -30)

FILE_COUNT=$(echo "$CODE_FILES" | grep -c "[^[:space:]]" 2>/dev/null || echo "0")

# Poprzednia wersja konspektu
PREV_KONSPEKT="BRAK"
if [ -f "$OUTPUT" ] && ! grep -q "Oczekiwanie na brief" "$OUTPUT" 2>/dev/null; then
  PREV_KONSPEKT=$(cat "$OUTPUT")
fi

# Zbuduj prompt
PROMPT="$(cat "$INSTRUKCJA")

---
Działasz jako copilot prezentacji konkursowej. Zaktualizuj konspekt i wsad do PopAI na podstawie poniższych danych.

Plik bazowy:
- docs/prompt_prd_turniej_60_minut.md

Dane wejściowe:

BRIEF:
$(cat "$PRD")

STAN_PRODUKTU_TERAZ:
- Liczba plików kodu: $FILE_COUNT
$(if [ "$FILE_COUNT" -gt 0 ] 2>/dev/null; then
  echo "- Pliki kodu:"
  echo "$CODE_FILES" | sed 's/^/  - /'
else
  echo "- Brak plików kodu (faza planowania)"
fi)

DOWODY_DZIALANIA:
[brak deployu - faza development]

RYZYKA_OTWARTE:
- Brief turniejowy może być szablonem bez konkretnych danych
- Brak kodu produkcyjnego jeśli FILE_COUNT=0

POPRZEDNIA_WERSJA_KONSPEKTU:
$PREV_KONSPEKT"

# Wywołaj claude headless i zapisz wynik
echo "$PROMPT" | claude --print > "$OUTPUT.tmp" 2>/dev/null \
  && mv "$OUTPUT.tmp" "$OUTPUT" \
  || rm -f "$OUTPUT.tmp"
