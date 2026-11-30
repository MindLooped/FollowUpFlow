#!/bin/sh
set -e
API_URL="${VITE_API_URL:-}"
MCP_URL="${VITE_MCP_URL:-}"
printf 'window.__FOLLOWUPFLOW_API_URL__ = "%s";\nwindow.__FOLLOWUPFLOW_MCP_URL__ = "%s";\n' "$API_URL" "$MCP_URL" > /app/dist/config.js
exec npm run preview -- --host 0.0.0.0 --port "${PORT:-8080}"
