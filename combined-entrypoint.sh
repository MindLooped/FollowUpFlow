#!/bin/sh
set -e
API_URL="${VITE_API_URL:-}"
MCP_URL="${VITE_MCP_URL:-}"
DIST_DIR="${FRONTEND_DIST:-/app/dist}"
printf 'window.__FOLLOWUPFLOW_API_URL__ = "%s";\nwindow.__FOLLOWUPFLOW_MCP_URL__ = "%s";\n' "$API_URL" "$MCP_URL" > "$DIST_DIR/config.js"
exec gunicorn backend.app:app --bind 0.0.0.0:${PORT:-8080} --workers 1 --timeout 120
