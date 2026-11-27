#!/usr/bin/env bash
# CI-Hilfe: führt die WebDriver-Kerntests für ein ZIEL aus (safari | safari-iphone-sim | safari-ipad-sim | chrome | edge),
# schreibt JUnit nach berichte/ci-macos/<ziel>.xml und gibt bei Fehlern die letzten Ausgabezeilen als
# GitHub-Annotationen aus (öffentlich über die API lesbar, ohne Log-Download).
set -u
ZIEL="$1"
mkdir -p berichte/ci-macos
LOG="berichte/ci-macos/${ZIEL}.log"
ZIEL="$ZIEL" node --test --test-concurrency=1 \
  --test-reporter=spec --test-reporter-destination=stdout \
  --test-reporter=junit --test-reporter-destination="berichte/ci-macos/${ZIEL}.xml" \
  tests/webdriver/kern.test.mjs 2>&1 | tee "$LOG"
rc=${PIPESTATUS[0]}
grep -E '^# Ziel ' "$LOG" | head -1 | sed "s/^/::notice title=${ZIEL}::/"
if [ "$rc" -ne 0 ]; then
  # Fehlschlagende Tests und letzte Zeilen als Annotationen (GitHub begrenzt auf 10 pro Schritt)
  { grep -E '^\s*✖|Error|error:' "$LOG" | head -6; tail -n 3 "$LOG"; } | sed -E "s/%/%25/g; s/^/::error title=${ZIEL}::/"
fi
exit "$rc"
