#!/usr/bin/env bash

set -euo pipefail

dry_run=
if [[ $# == 1 && $1 == --dry-run ]]; then
  dry_run=--dry-run
elif [[ $# != 0 ]]; then
  printf 'Usage: %s [--dry-run]\n' "$0" >&2
  exit 2
fi

DEPLOY_HOST="${DEPLOY_HOST:-a1digital.ca}"
DEPLOY_USER="${DEPLOY_USER:-my_webapp__2}"
DEPLOY_PORT="${DEPLOY_PORT:-22}"
if [[ ! "$DEPLOY_HOST" =~ ^[a-zA-Z0-9_.-]+$ || ! "$DEPLOY_USER" =~ ^[a-zA-Z0-9_.-]+$ || ! "$DEPLOY_PORT" =~ ^[0-9]{1,5}$ ]] ||
  (( 10#$DEPLOY_PORT < 1 || 10#$DEPLOY_PORT > 65535 )); then
  printf 'Set a valid SFTP hostname, username, and port.\n' >&2
  exit 2
fi

if ! command -v lftp >/dev/null; then
  printf 'Install the lftp client first (brew install lftp on macOS).\n' >&2
  exit 1
fi

cd -- "$(dirname -- "${BASH_SOURCE[0]}")"
if [[ ! -x ./node_modules/.bin/pagefind ]]; then
  printf 'Install the build dependencies with npm ci first.\n' >&2
  exit 1
fi

build_dir="$(mktemp -d "${TMPDIR:-/tmp}/a1digital-deploy.XXXXXX")"
trap 'rm -rf -- "$build_dir"' EXIT

hugo --environment production --destination "$build_dir"
./node_modules/.bin/pagefind --site "$build_dir"
test -s "$build_dir/index.html"
test -s "$build_dir/pagefind/pagefind.js"

password="${LFTP_PASSWORD:-}"
if [[ -z "$password" ]]; then
  if ! read -r -s -p "SFTP password for $DEPLOY_USER@$DEPLOY_HOST: " password </dev/tty; then
    printf '\nRun from a terminal or supply LFTP_PASSWORD securely.\n' >&2
    exit 1
  fi
  printf '\n'
fi

# The My Webapp SFTP account sees its document root as /www.
(
  cd -- "$build_dir"
  LFTP_PASSWORD="$password" lftp --norc <<LFTP
set cmd:fail-exit yes
set net:max-retries 1
set net:timeout 15
set sftp:connect-program "ssh -a -x -o StrictHostKeyChecking=yes -o PubkeyAuthentication=no -o ConnectTimeout=5"
open --env-password --user "$DEPLOY_USER" -p "$DEPLOY_PORT" "sftp://$DEPLOY_HOST"
cd /www
mirror --reverse --delete --no-perms --upload-older --verbose $dry_run . .
bye
LFTP
)

if [[ -n "$dry_run" ]]; then
  printf 'Dry run complete.\n'
else
  printf 'Deployed files for https://a1digital.ca/.\n'
fi
