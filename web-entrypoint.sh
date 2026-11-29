#!/bin/sh
set -e
API_URL="${VITE_API_URL:-}"
printf 'window.__FOLLOWUPFLOW_API_URL__ = "%s";\n' "$API_URL" > /app/dist/config.js
exec npm run preview -- --host 0.0.0.0 --port "${PORT:-8080}"
