#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO_ROOT"

rm -rf test-results playwright-report

echo "=== 1. Running Playwright + axe + live WebGL 6-scale E2E suite ==="
npx playwright test --reporter=list

echo "=== 2. Capturing all 7 live WebGL Quantum -> Phases -> Universe stages ==="
mkdir -p artifacts/cosmic-webgl-verification
PORT=3017 HOSTNAME=127.0.0.1 node scripts/start.mjs >artifacts/cosmic-webgl-verification/.server.log 2>&1 &
SERVER_PID=$!
trap 'kill "$SERVER_PID" 2>/dev/null || true; rm -f artifacts/cosmic-webgl-verification/.server.log' EXIT

for _ in $(seq 1 30); do
  if curl -fsS http://127.0.0.1:3017/api/health >/dev/null 2>&1; then
    break
  fi
  sleep 0.5
done

COSMIC_BASE_URL=http://127.0.0.1:3017 node scripts/capture-cosmic-stages.mjs
rm -rf test-results playwright-report

echo "=== 3. Verifying SHA256SUMS.txt ==="
(cd artifacts/cosmic-webgl-verification && shasum -a 256 -c SHA256SUMS.txt)
echo "=== DONE: Playwright + axe + 7 live WebGL stage captures complete ==="
