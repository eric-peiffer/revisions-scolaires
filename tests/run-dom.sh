#!/usr/bin/env bash
# DOM smoke test in jsdom (no real browser). Tools come from nix; jsdom is installed in a
# scratch directory (JSDOM_DIR, default .tmp/jsdom in the repo, git-ignored), never globally.
set -euo pipefail
cd "$(dirname "$0")/.."
SCRATCH="${SCRATCH:-$PWD/.tmp}"
JSDOM_DIR="${JSDOM_DIR:-$SCRATCH/jsdom/node_modules/jsdom}"
if [ ! -d "$JSDOM_DIR" ]; then
  mkdir -p "$SCRATCH/jsdom"
  (cd "$SCRATCH/jsdom" && nix shell nixpkgs#nodejs -c npm install --cache "$SCRATCH/npmcache" --no-audit --no-fund jsdom@25)
fi
BUNDLE="$SCRATCH/bundle.js"
nix shell nixpkgs#esbuild -c esbuild js/app.js --bundle --format=iife --log-level=warning --outfile="$BUNDLE"
JSDOM_DIR="$JSDOM_DIR" BUNDLE="$BUNDLE" exec nix shell nixpkgs#nodejs -c node tests/dom.test.mjs "$@"
