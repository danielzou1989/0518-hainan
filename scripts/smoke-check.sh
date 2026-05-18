#!/usr/bin/env bash
set -euo pipefail

PORTAL_BASE_URL="${PORTAL_BASE_URL:-http://127.0.0.1:3001}"
API_BASE_URL="${API_BASE_URL:-http://127.0.0.1:4000/api/v1}"

require() {
  command -v "$1" >/dev/null 2>&1 || {
    echo "missing required command: $1" >&2
    exit 1
  }
}

require curl
require jq

echo "[smoke] GET /health"
curl -fsS "${API_BASE_URL}/health" | jq '.status == "ok"' | grep true >/dev/null

echo "[smoke] GET /public/bootstrap"
curl -fsS "${API_BASE_URL}/public/bootstrap" \
  | jq '(.homepage.hero | length) >= 1 and (.site.intakeForms.forms | length) >= 1' \
  | grep true >/dev/null

echo "[smoke] GET /public/search?query=政策"
curl -fsS "${API_BASE_URL}/public/search?query=%E6%94%BF%E7%AD%96&localeCode=zh-CN" \
  | jq '(.results | length) >= 1 and .results[0].moduleGroup == "policy"' \
  | grep true >/dev/null

echo "[smoke] HEAD /zh-CN/policy"
curl -fsSI "${PORTAL_BASE_URL}/zh-CN/policy" | grep "200 OK" >/dev/null

echo "[smoke] HEAD /en-US/policy/cross-border-support-policy"
curl -fsSI "${PORTAL_BASE_URL}/en-US/policy/cross-border-support-policy" | grep "200 OK" >/dev/null

echo "[smoke] HEAD /zh-CN/search?query=政策"
curl -fsSI "${PORTAL_BASE_URL}/zh-CN/search?query=%E6%94%BF%E7%AD%96" | grep "200 OK" >/dev/null

echo "smoke checks passed"
