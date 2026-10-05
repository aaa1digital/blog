#!/usr/bin/env bash

set -euo pipefail

REMOTE_USER="my_webapp"
REMOTE_HOST="enumerator-dev.apps.marketstand.ca"
REMOTE_PATH="~/www"
SOURCE_DIR="public/"

GREEN="\033[32m"
YELLOW="\033[33m"
CYAN="\033[36m"
RED="\033[31m"
RESET="\033[0m"
BOLD="\033[1m"

section() {
  echo -e "${CYAN}${BOLD}$1${RESET}"
}

ok() {
  echo -e "${GREEN}✔${RESET} $1"
}

fail() {
  echo -e "${RED}✘${RESET} $1" >&2
}

# --- Inject atUri ---
section "→ Inject atUri"
npm run at-proto inject

# --- Git ---
section "→ Git"
git add --all
git commit -m 'deploy' || true
git push

# --- Build ---
section "→ Build"
hugo

# --- Deploy ---
section "→ Deploy"

if ! ssh -q -o BatchMode=yes -o ConnectTimeout=5 -vvv "${REMOTE_USER}@${REMOTE_HOST}" exit; then
  fail "SSH connection failed. Unlock your 1Password SSH key."
  exit 1
fi

rsync -avz --delete --progress --stats \
  "${SOURCE_DIR}" \
  "${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_PATH}"

# --- Publish to Standard Site ---
section "→ Publish Standard Site"
npm run at-proto publish

ok "Deployed! 🚀"
