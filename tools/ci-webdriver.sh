#!/usr/bin/env bash
# CI-Hilfe: führt die WebDriver-Tests für ein ZIEL aus (safari | safari-iphone-sim | safari-ipad-sim | chrome | edge),
# zweites Argument: Testdatei in tests/webdriver ohne Endung (Standard: kern; Phase 10: trainer).
# Schreibt JUnit nach berichte/ci-macos/<name>.xml und gibt Ergebnis bzw. Fehlerursache als GitHub-Annotation
# aus (öffentlich über die API lesbar, ohne Log-Download).
set -u
ZIEL="$1"
TEST="${2:-kern}"
NAME="$ZIEL"; [ "$TEST" != "kern" ] && NAME="${ZIEL}-${TEST}"
mkdir -p berichte/ci-macos
LOG="berichte/ci-macos/${NAME}.log"
ZIEL="$ZIEL" node --test --test-concurrency=1 \
  --test-reporter=spec --test-reporter-destination=stdout \
  --test-reporter=junit --test-reporter-destination="berichte/ci-macos/${NAME}.xml" \
  "tests/webdriver/${TEST}.test.mjs" > "$LOG" 2>&1
rc=$?
cat "$LOG"
node tools/ci-annotation.mjs "$NAME" "$LOG" "$rc"
exit "$rc"
