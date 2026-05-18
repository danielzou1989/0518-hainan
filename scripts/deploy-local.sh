#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="$ROOT_DIR/.env.production"
COMPOSE_FILE="$ROOT_DIR/deploy/docker-compose.production.yml"

cd "$ROOT_DIR"

if [ ! -f "$ENV_FILE" ]; then
  cp "$ROOT_DIR/.env.oneclick.example" "$ENV_FILE"
  echo "Created .env.production from .env.oneclick.example"
fi

docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" up -d --build
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" exec -T api node ../../node_modules/typeorm/cli.js -d dist/database/data-source.js migration:run
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" exec -T api node dist/scripts/seed-staging.js

env_value() {
  awk -F= -v key="$1" '$1 == key { print substr($0, index($0, "=") + 1) }' "$ENV_FILE" | tail -n 1
}

PORTAL_PORT="$(env_value PORTAL_HOST_PORT)"
ADMIN_PORT="$(env_value ADMIN_HOST_PORT)"
API_PORT="$(env_value API_HOST_PORT)"

echo "Portal: http://localhost:${PORTAL_PORT:-3000}"
echo "Admin:  http://localhost:${ADMIN_PORT:-3001}"
echo "API:    http://localhost:${API_PORT:-4000}/api/v1/health"
