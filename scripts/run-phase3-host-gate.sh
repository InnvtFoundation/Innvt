#!/usr/bin/env bash
set -euo pipefail

cd /Users/jp/Organization/Innvt/Repositories/Home
mkdir -p artifacts/phase3-prerelease artifacts/phase2-visual-parity
rm -rf test-results playwright-report

echo "=== [1/6] IW-P3-01a: Full unfiltered production gate (npm run test:production) ==="
npm run test:production

echo "=== [2/6] Static prerendered HTML, Brahmand purge & mathematical WCAG 2.1 AA audit ==="
node scripts/verify-prerendered-static.mjs

echo "=== [3/6] IW-P3-01b: Dependency vulnerability audit (npm audit --audit-level=moderate) ==="
set +e
npm audit --audit-level=moderate --json >artifacts/phase3-prerelease/npm-audit.json 2>&1
AUDIT_RC=$?
set -e
npm audit --audit-level=moderate >artifacts/phase3-prerelease/npm-audit.txt 2>&1 || true
echo "npm audit exit code: $AUDIT_RC (details in artifacts/phase3-prerelease/npm-audit.txt)"

echo "=== [4/6] Starting standalone server on 127.0.0.1:3017 for Parity, Lighthouse & Mobile Matrix ==="
PORT=3017 HOSTNAME=127.0.0.1 node scripts/start.mjs >artifacts/phase3-prerelease/.server.log 2>&1 &
SERVER_PID=$!
cleanup_server() {
  kill "$SERVER_PID" 2>/dev/null || true
  rm -f artifacts/phase3-prerelease/.server.log
}
trap cleanup_server EXIT

for _ in $(seq 1 30); do
  if curl -fsS http://127.0.0.1:3017/api/health >/dev/null 2>&1; then
    break
  fi
  sleep 0.5
done

echo "--- Capturing refreshed 11 live visual-parity PNGs (incl. canonical Brahmand Metaverse copy) ---"
PARITY_BASE_URL=http://127.0.0.1:3017 node scripts/capture-phase2-parity.mjs
(cd artifacts/phase2-visual-parity && shasum -a 256 -c SHA256SUMS.txt)

echo "=== [5/6] IW-P3-02: Official Google Lighthouse CWV audit (Dark/Light x Desktop/Mobile) ==="
PHASE3_BASE_URL=http://127.0.0.1:3017 node scripts/run-phase3-lighthouse.mjs

echo "=== [6/6] IW-P3-04: Mobile browser matrix (Android Chrome + iOS WebKit/Safari + 200% zoom + reduced motion) ==="
PHASE3_BASE_URL=http://127.0.0.1:3017 node scripts/run-phase3-mobile-matrix.mjs

cleanup_server
trap - EXIT
rm -rf test-results playwright-report

echo "=== [Bonus / IW-P3-03] Running local Docker standalone + Nginx production stack smoke check ==="
bash scripts/run-phase3-docker-smoke.sh

if [ "$AUDIT_RC" -ne 0 ]; then
  echo "WARNING: npm audit --audit-level=moderate exited $AUDIT_RC — review artifacts/phase3-prerelease/npm-audit.txt"
  exit "$AUDIT_RC"
fi

echo "=== ALL PHASE 3 HOST PRE-RELEASE GATES PASSED ==="
