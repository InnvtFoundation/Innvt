#!/usr/bin/env bash
set -euo pipefail

cd /Users/jp/Organization/Innvt/Repositories/Home
mkdir -p artifacts/phase3-prerelease
LOG_FILE="artifacts/phase3-prerelease/docker-smoke.log"

if ! docker info >/dev/null 2>&1; then
  echo "BLOCKED: Docker daemon is not running on host. Start Docker Desktop / Colima and re-run scripts/run-phase3-docker-smoke.sh." | tee "$LOG_FILE"
  exit 2
fi

cleanup() {
  docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml down --remove-orphans >/dev/null 2>&1 || true
}
trap cleanup EXIT

{
  echo "=== Building & starting local production stack (Next.js standalone + Nginx 1.30.5-alpine) ==="
  docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml up -d --build --wait
  echo "=== Container Status ==="
  docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml ps
  echo "=== Running deploy/check-local-stack.mjs against http://127.0.0.1:8080 ==="
  node deploy/check-local-stack.mjs http://127.0.0.1:8080
  echo "=== Security Headers Sample (/) ==="
  curl -fsSI http://127.0.0.1:8080/
  echo "=== PASS: Local Docker standalone + Nginx production stack smoke check succeeded ==="
} 2>&1 | tee "$LOG_FILE"
