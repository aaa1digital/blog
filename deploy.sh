#!/usr/bin/env bash
set -euo pipefail

# Required environment variables:
#   DO_SPACES_KEY      - DigitalOcean Spaces access key
#   DO_SPACES_SECRET   - DigitalOcean Spaces secret key
#   DO_SPACES_REGION   - e.g. nyc3, sfo3
#   DO_SPACES_BUCKET   - bucket name

for var in DO_SPACES_KEY DO_SPACES_SECRET DO_SPACES_REGION DO_SPACES_BUCKET; do
  if [[ -z "${!var:-}" ]]; then
    echo "Error: $var is not set" >&2
    exit 1
  fi
done

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
BUILD_DIR="$SCRIPT_DIR/public"
ENDPOINT="https://${DO_SPACES_REGION}.digitaloceanspaces.com"

echo "Building site..."
HUGO_OUTPUT=$(hugo --source "$SCRIPT_DIR" --minify --cleanDestinationDir --printPathWarnings 2>&1)
echo "$HUGO_OUTPUT"
if echo "$HUGO_OUTPUT" | grep -q "Duplicate target paths:"; then
  echo "Error: Duplicate target paths detected. Aborting deploy." >&2
  exit 1
fi

echo "Syncing to s3://${DO_SPACES_BUCKET}..."
s3cmd sync \
  --access_key="$DO_SPACES_KEY" \
  --secret_key="$DO_SPACES_SECRET" \
  --host="${DO_SPACES_REGION}.digitaloceanspaces.com" \
  --host-bucket="%(bucket)s.${DO_SPACES_REGION}.digitaloceanspaces.com" \
  --region="$DO_SPACES_REGION" \
  --no-mime-magic \
  --guess-mime-type \
  --delete-removed \
  --acl-public \
  --add-header="Cache-Control: public, max-age=3600" \
  "$BUILD_DIR/" \
  "s3://${DO_SPACES_BUCKET}/"

echo "Deploy complete."
