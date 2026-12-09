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

Schema changes go in a new file under `db/migrations/` (`0002_….sql`); never edit an applied migration.
Then `npx wrangler d1 migrations apply euquarter-db --remote`.

## 5. Images

Two options, both supported:

- **Static (default, zero setup):** put files in `public/images/` and commit. Referenced as `/images/foo.jpg`.
- **R2 uploads:** create a bucket and bind it as `IMAGES` in `wrangler.jsonc`:
  ```jsonc
  "r2_buckets": [{ "binding": "IMAGES", "bucket_name": "euquarter-images" }]
  ```
  The admin API then accepts `PUT /api/admin/images/:key` and serves them from `/images/:key`.

## 6. GitHub Actions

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
