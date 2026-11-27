#!/usr/bin/env bash
# CI-Hilfe: führt die WebDriver-Kerntests für ein ZIEL aus (safari | safari-iphone-sim | safari-ipad-sim | chrome | edge),
# schreibt JUnit nach berichte/ci-macos/<ziel>.xml und gibt Ergebnis bzw. Fehlerursache als GitHub-Annotation
# aus (öffentlich über die API lesbar, ohne Log-Download).
set -u
ZIEL="$1"
mkdir -p berichte/ci-macos
LOG="berichte/ci-macos/${ZIEL}.log"
ZIEL="$ZIEL" node --test --test-concurrency=1 \
  --test-reporter=spec --test-reporter-destination=stdout \
  --test-reporter=junit --test-reporter-destination="berichte/ci-macos/${ZIEL}.xml" \
  tests/webdriver/kern.test.mjs > "$LOG" 2>&1
rc=$?
cat "$LOG"
node tools/ci-annotation.mjs "$ZIEL" "$LOG" "$rc"
exit "$rc"
