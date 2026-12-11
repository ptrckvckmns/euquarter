# Deploying to Cloudflare

The project is a single Worker that serves the static frontend and the `/api` routes, with a D1 database bound
as `DB`. One deploy = website + API + database access.

## 1. One-time setup

```bash
npm install
npx wrangler login
```

Create the database and copy the printed `database_id` into `wrangler.jsonc` (replace the all-zeros placeholder):

```bash
npx wrangler d1 create euquarter-db
```

Create the admin secret (minimum 16 characters — shorter tokens are rejected by the API):

```bash
npx wrangler secret put ADMIN_TOKEN
```

Update the public vars in `wrangler.jsonc`:

```jsonc
"vars": {
  "SITE_NAME": "The EU Quarter",
  "SITE_URL": "https://your-domain.example",
  "ALLOWED_ORIGINS": "https://your-domain.example"
}
```

`ALLOWED_ORIGINS` matters for the native app: add the origins your app shell sends (`capacitor://localhost`,
`ionic://localhost`) if you ship one. Requests with no `Origin` header (server-to-server) are always allowed.

## 2. First deploy

```bash
npm run build
npx wrangler d1 migrations apply euquarter-db --remote
npx wrangler d1 execute euquarter-db --remote --file=./db/seed.sql
npm run deploy
```

## 3. Custom domain

In the Cloudflare dashboard: **Workers & Pages → euquarter → Settings → Domains & Routes → Add custom domain**.
Because the Worker already serves the SPA, no separate Pages project is needed.

## 4. Ongoing releases

```bash
npm run deploy
```

Schema changes go in a new file under `migrations/` (`0002_….sql`); never edit an applied migration.
Then `npx wrangler d1 migrations apply euquarter-db --remote`.

## 5. Images

Two options, both supported:

- **Static (default, zero setup):** put files in `public/images/` and commit. Referenced as `/images/foo.jpg`.
- **R2 uploads:** create a bucket and bind it as `IMAGES` in `wrangler.jsonc`:
  ```jsonc
  "r2_buckets": [{ "binding": "IMAGES", "bucket_name": "euquarter-images" }]
  ```
  The admin API then accepts `PUT /api/admin/images/:key` and serves them from `/images/:key`.

## 6. Email (form notifications)

The public forms write to D1 first and then send a notification mail. The row is
the record; the mail is only the alert, so a mail failure never loses a
submission — it logs `[mail] send failed` and returns 201 anyway.

One-time setup per domain:

1. **Enable Email Routing** for the zone (`euquarter.eu`). This *replaces* the
   zone's MX records with Cloudflare's, so a domain with a live mailbox
   elsewhere needs those records migrated first — check `dig MX` before you
   start. The SPF record also has to drop the old provider and pick up
   `include:_spf.mx.cloudflare.net`, or Email Routing reports
   `misconfigured`.
2. **Verify the destination address** in the dashboard (Compute → Email Service
   → Email Routing → Destination addresses). The free plan can *only* send to
   verified addresses.
3. **Bind the sender** in `wrangler.jsonc`:
   ```jsonc
   "send_email": [{ "name": "EMAIL", "destination_address": "you@example.com" }]
   ```
   `destination_address` pins the recipient, so the Worker cannot be used to
   mail arbitrary addresses.

Verify a send end to end:

```bash
npx wrangler tail --format=pretty      # in one terminal
curl -s -X POST https://euquarter.eu/api/submissions \
  -H 'Content-Type: application/json' \
  -d '{"kind":"contact","message":"test","source":"diagnostic"}'
```

Expect `(log) [mail] sent [EU Quarter] …`. Then clean up:
`DELETE FROM submissions WHERE source='diagnostic';`

## 7. GitHub Actions

`.github/workflows/deploy.yml` deploys on every push to `main`. Add two repository secrets:

| Secret | Where to get it |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare dashboard → My Profile → API Tokens → *Edit Cloudflare Workers* template |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare dashboard → Workers & Pages → Account ID |

## Backups

D1 is the only stateful component. Take a SQL dump before risky imports:

```bash
npx wrangler d1 export euquarter-db --remote --output backup-$(date +%F).sql
```

Or export the tables you care about as spreadsheets — that is what `scripts/sync.mjs` is for.
