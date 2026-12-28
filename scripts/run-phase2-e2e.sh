#!/usr/bin/env bash
set -euo pipefail

cd /Users/jp/Organization/Innvt/Repositories/Home

rm -rf test-results playwright-report

echo "=== 1. Running full Playwright + axe suite (82 cases across Desktop & Mobile, 11 routes, Dark & Light) ==="
npx playwright test --reporter=list

echo "=== 2. Capturing live Phase 2 visual-parity PNG screenshots ==="
mkdir -p artifacts/phase2-visual-parity
PORT=3017 HOSTNAME=127.0.0.1 node scripts/start.mjs >artifacts/phase2-visual-parity/.server.log 2>&1 &
SERVER_PID=$!
trap 'kill "$SERVER_PID" 2>/dev/null || true; rm -f artifacts/phase2-visual-parity/.server.log' EXIT

for _ in $(seq 1 30); do
  if curl -fsS http://127.0.0.1:3017/api/health >/dev/null 2>&1; then
    break
  fi
  sleep 0.5
done

PARITY_BASE_URL=http://127.0.0.1:3017 node scripts/capture-phase2-parity.mjs
rm -rf test-results playwright-report

echo "=== 3. Verifying SHA256SUMS.txt ==="
(cd artifacts/phase2-visual-parity && shasum -a 256 -c SHA256SUMS.txt)
echo "=== DONE: 82/82 Playwright + axe + 11 live visual-parity captures complete ==="
