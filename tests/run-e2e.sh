#!/usr/bin/env bash
# Run the end-to-end test with Playwright obtained through nix (nothing installed globally).
set -euo pipefail
cd "$(dirname "$0")/.."
PW="$(nix build --no-link --print-out-paths nixpkgs#playwright-test)"
BROWSERS="$(nix build --no-link --print-out-paths nixpkgs#playwright-driver.browsers)"
export PW_NODE_MODULES="$PW/lib/node_modules"
export PLAYWRIGHT_BROWSERS_PATH="$BROWSERS"
exec nix shell nixpkgs#nodejs -c node tests/e2e.mjs "$@"
