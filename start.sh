#!/usr/bin/env bash
# Start the revision app on the local network (all interfaces).
# Usage: ./start.sh [port]   (default 8642)
set -euo pipefail
cd "$(dirname "$0")"
PORT="${1:-${PORT:-8642}}"
IP="$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || hostname -I 2>/dev/null | awk '{print $1}' || echo localhost)"
echo "Révisions scolaires → http://${IP}:${PORT}/  (Ctrl+C pour arrêter)"
exec nix shell nixpkgs#python3 -c python3 serve.py "$PORT"
