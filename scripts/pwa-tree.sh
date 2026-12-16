#!/usr/bin/env bash
# Return a publication tree with its versioned worker; no refs or working files change.
set -euo pipefail
tree="$(git rev-parse "$1^{tree}")"
worker="$(
  {
    printf 'const RELEASE = { version: "%s", assets: [\n' "$tree"
    git ls-tree -rz --name-only "$tree" -- index.html manifest.webmanifest manifest.test.webmanifest favicon.svg icons css js |
      while IFS= read -r -d '' path; do
        if [[ ! "$path" =~ ^[a-zA-Z0-9_./-]+$ ]]; then
          echo "Unsupported offline asset path: $path" >&2
          exit 1
        fi
        printf '  "%s",\n' "$path"
      done || exit 1
    printf '] };\n'
    git show "$tree:service-worker.js"
  } | git hash-object -w --stdin
)"
{
  git ls-tree "$tree" | awk -F '\t' '$2 != "service-worker.js"'
  printf '100644 blob %s\tservice-worker.js\n' "$worker"
} | git mktree
