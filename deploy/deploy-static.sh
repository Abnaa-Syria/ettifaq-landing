#!/usr/bin/env bash
# Builds a Vite site from its git repo and publishes it to a web root.
# Usage (on the server):
#   bash deploy-static.sh <repo-dir> <web-root>
#   bash deploy-static.sh /opt/ettifaq/etifaq-landing   /var/www/ettifaq-kw.com/html
#   bash deploy-static.sh /opt/ettifaq/etifaq-dashboard /var/www/admin.ettifaq-kw.com/html
set -euo pipefail
REPO="$1"
WEBROOT="$2"

cd "$REPO"
echo "==> pull"
git pull --ff-only
echo "==> install"
npm ci --no-audit --no-fund
echo "==> build"
npm run build
echo "==> publish to $WEBROOT"
mkdir -p "$WEBROOT"
# Copy the new files first, then remove what the new build no longer has.
rsync -a --delete dist/ "$WEBROOT/"
echo "==> done: $(git log --oneline -1)"
