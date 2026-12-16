#!/usr/bin/env bash
# Publish the current state of the local branch (default: master) to GitHub as ONE new commit
# on top of the public history, signed only with the GitHub noreply identity.
# The local history (and its local author identity) never leaves this machine:
#   - the public history lives on the local branch "publish" (one commit per publication);
#   - each publication = the tree of master with a versioned offline cache list, parent = publish;
#   - "publish" is pushed to "main" on GitHub, GitHub Pages redeploys automatically.
# Usage: ./publish.sh ["message"]
set -euo pipefail
cd "$(dirname "$0")"

SOURCE="${SOURCE:-master}"
REMOTE_URL="${REMOTE_URL:-https://github.com/eric-peiffer/revisions-scolaires.git}"
PUB_NAME="${PUB_NAME:-eric-peiffer}"
PUB_EMAIL="${PUB_EMAIL:-31536089+eric-peiffer@users.noreply.github.com}"
MSG="${1:-Publication du $(date +%Y-%m-%d)}"

case "$PUB_EMAIL" in *@users.noreply.github.com) ;; *) echo "❌ PUB_EMAIL must be a GitHub noreply address" >&2; exit 1 ;; esac
if [ -n "$(git status --porcelain)" ]; then echo "❌ uncommitted changes: commit them on $SOURCE first" >&2; exit 1; fi

tree="$(bash scripts/pwa-tree.sh "$SOURCE")"
parent="$(git rev-parse --verify -q refs/heads/publish || true)"
if [ -n "$parent" ] && [ "$(git rev-parse "$parent^{tree}")" = "$tree" ]; then echo "Nothing new to publish."; exit 0; fi

commit="$(GIT_AUTHOR_NAME="$PUB_NAME" GIT_AUTHOR_EMAIL="$PUB_EMAIL" GIT_COMMITTER_NAME="$PUB_NAME" GIT_COMMITTER_EMAIL="$PUB_EMAIL" \
  git commit-tree "$tree" ${parent:+-p "$parent"} -m "$MSG")"

# safety net: every commit about to be pushed must carry the noreply identity only
bad="$(git log --format='%ae%n%ce' "$commit" | grep -v '@users.noreply.github.com$' || true)"
if [ -n "$bad" ]; then echo "❌ non-noreply identity in the publish history: $bad" >&2; exit 1; fi

git update-ref refs/heads/publish "$commit" ${parent:+"$parent"}
git -c credential.helper= -c credential.helper="!gh auth git-credential" push "$REMOTE_URL" "refs/heads/publish:refs/heads/main"
echo "✅ published $commit → $REMOTE_URL (main)"
