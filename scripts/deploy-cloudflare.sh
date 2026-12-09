#!/usr/bin/env bash
# One-command deploy of The EU Quarter to your own Cloudflare account.
#
#   export CLOUDFLARE_API_TOKEN=...
#   export CLOUDFLARE_ACCOUNT_ID=9595719d02973a3321e55c839b0deb3b
#   ./scripts/deploy-cloudflare.sh
#
# What it does (idempotent — safe to re-run):
#   1. verifies the token
#   2. creates the D1 database if it does not exist, and writes its id into wrangler.jsonc
#   3. applies migrations
#   4. seeds taxonomy + welcome copy on a brand-new database only
#   5. sets the ADMIN_TOKEN secret if provided, otherwise generates one
#   6. builds and deploys the Worker
#
# Requires the API token to have, on this account:
#   Workers Scripts: Edit · D1: Edit · Account Settings: Read
#   (+ Workers R2 Storage: Edit if you want image uploads)
set -euo pipefail

cd "$(dirname "$0")/.."

DB_NAME="euquarter-db"
WORKER_NAME="euquarter"
WRANGLER_CONFIG="wrangler.jsonc"

die() { echo "error: $*" >&2; exit 1; }
step() { printf '\n\033[1m→ %s\033[0m\n' "$*"; }

[ -n "${CLOUDFLARE_API_TOKEN:-}" ] || die "CLOUDFLARE_API_TOKEN is not set."

if [ -z "${CLOUDFLARE_ACCOUNT_ID:-}" ]; then
  echo "CLOUDFLARE_ACCOUNT_ID not set; letting wrangler pick the single account on this token."
else
  export CLOUDFLARE_ACCOUNT_ID
fi

step "Checking credentials"
npx wrangler whoami 2>&1 | tail -12 || die "Token was rejected. Check its scopes and that it is not expired."

step "Ensuring database ${DB_NAME} exists"
DB_ID="$(npx wrangler d1 list --json 2>/dev/null \
  | node -e 'let d="";process.stdin.on("data",c=>d+=c).on("end",()=>{try{const j=JSON.parse(d);const hit=(Array.isArray(j)?j:[]).find(x=>x.name===process.argv[1]);if(hit)console.log(hit.uuid||hit.id||"")}catch{}})' "$DB_NAME")"

FRESH_DB=0
if [ -z "$DB_ID" ]; then
  FRESH_DB=1
  echo "  not found — creating it"
  CREATE_OUT="$(npx wrangler d1 create "$DB_NAME" 2>&1)" || { echo "$CREATE_OUT"; die "Could not create the database."; }
  echo "$CREATE_OUT" | tail -5
  DB_ID="$(printf '%s' "$CREATE_OUT" | grep -oE '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}' | head -1)"
  [ -n "$DB_ID" ] || die "Created the database but could not read its id. Paste it into ${WRANGLER_CONFIG} manually."
else
  echo "  already exists: ${DB_ID}"
fi

step "Pointing ${WRANGLER_CONFIG} at database ${DB_ID}"
node -e '
const fs = require("node:fs");
const file = process.argv[1], id = process.argv[2];
let text = fs.readFileSync(file, "utf8");
const re = /("database_id"\s*:\s*")[^"]*(")/;
if (!re.test(text)) { console.error("database_id line not found in " + file); process.exit(1); }
const before = text;
text = text.replace(re, "$1" + id + "$2");
if (text !== before) { fs.writeFileSync(file, text); console.log("  updated database_id"); }
else console.log("  database_id already correct");
' "$WRANGLER_CONFIG" "$DB_ID"
# Also keep the commented "database_name" in sync in case the db was renamed.
sed -i.bak "s/\"database_name\": \"[^\"]*\"/\"database_name\": \"${DB_NAME}\"/" "$WRANGLER_CONFIG" 2>/dev/null || true
rm -f "${WRANGLER_CONFIG}.bak"

step "Applying migrations"
npx wrangler d1 migrations apply "$DB_NAME" --remote

if [ "$FRESH_DB" = "1" ] || [ "${SEED:-}" = "1" ]; then
  step "Seeding taxonomy and welcome copy"
  npx wrangler d1 execute "$DB_NAME" --remote --file=./db/seed.sql > /dev/null
  echo "  seeded (sample listings are flagged is_sample = 1)"
else
  echo "  database already had data — skipping seed (set SEED=1 to force)"
fi

if [ -n "${ADMIN_TOKEN:-}" ]; then
  step "Setting ADMIN_TOKEN secret"
  printf '%s' "$ADMIN_TOKEN" | npx wrangler secret put ADMIN_TOKEN --name "$WORKER_NAME"
else
  step "Generating an ADMIN_TOKEN secret (save the value shown below)"
  GENERATED="$(node -e 'console.log(require("node:crypto").randomBytes(24).toString("base64url"))')"
  printf '%s' "$GENERATED" | npx wrangler secret put ADMIN_TOKEN --name "$WORKER_NAME"
  echo
  echo "  ADMIN_TOKEN = ${GENERATED}"
  echo "  Save this now — it is your /admin password and cannot be read back."
fi

step "Building"
npm run build

step "Deploying"
npx wrangler deploy

step "Done"
echo "Your Worker is live. Check the deploy output above for its URL,"
echo "then open /admin and paste the ADMIN_TOKEN to start editing."
echo
echo "Verify:  curl https://<your-worker-url>/api/health"
