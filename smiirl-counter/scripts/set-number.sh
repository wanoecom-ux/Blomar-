#!/usr/bin/env bash
# Set the number the counter shows (manual provider).
#   ./set-number.sh 1234
#   SERVER=http://192.168.1.50 ./set-number.sh 1234
#   TOKEN=secret ./set-number.sh 1234
set -euo pipefail

NUMBER="${1:-}"
if [[ -z "$NUMBER" ]]; then
  echo "usage: $0 <number>" >&2
  exit 1
fi

SERVER="${SERVER:-http://localhost}"
AUTH=()
[[ -n "${TOKEN:-}" ]] && AUTH=(-H "X-Admin-Token: ${TOKEN}")

curl -fsS -X POST "${SERVER}/admin/number" \
  -H 'Content-Type: application/json' \
  "${AUTH[@]}" \
  -d "{\"number\": ${NUMBER}}"
echo
