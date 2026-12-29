#!/usr/bin/env bash
set -euo pipefail

cd /Users/jp/Organization/Innvt/Repositories/Home
mkdir -p artifacts/phase3-prerelease
rm -rf test-results playwright-report

echo "=== 1. Resolving all non-breaking moderate/high/critical advisories (npm audit fix) ==="
npm audit fix

echo "=== 2. Verifying 0 vulnerabilities at >= moderate (npm audit --audit-level=moderate) ==="
npm audit --audit-level=moderate | tee artifacts/phase3-prerelease/npm-audit.txt

echo "=== 3. Re-running full unfiltered pre-release gate (npm run test:production) ==="
npm run test:production

echo "=== 4. Verifying static prerendered HTML, Brahmand purge & WCAG 2.1 AA contrast ==="
node scripts/verify-prerendered-static.mjs

rm -rf test-results playwright-report
echo "=== PASS: IW-P3-01 (test:production 82/82 + npm audit 0 moderate+ CVEs) COMPLETE ==="
