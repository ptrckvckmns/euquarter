# `euquarter.eu` on Cloudflare

> **Status: DONE.** The zone is **active** on Cloudflare, the nameservers point at
> `alexis.ns.cloudflare.com` / `annabel.ns.cloudflare.com`, the mail records survived the
> move, the Worker is bound to both the apex and `www`, and `www` 301-redirects to the
> apex. Sections 1–5 below are kept as the historical record of how the move was made and
> as the rollback reference — you do not need to perform them again.
>
> Verified 2026-12-10:
> - `https://euquarter.eu/` → 200, serving the Worker
> - `https://www.euquarter.eu/` → 301 → `https://euquarter.eu/`
> - `curl https://euquarter.eu/api/health` → `{"ok":true,...}`

## The redirect rule (what was added last)

The `www` → apex redirect is a **zone-level Single Redirect rule**, not Worker code.
That matters because `wrangler.jsonc` sets `run_worker_first: ["/api/*"]`, so the Worker
never sees ordinary page requests — a redirect in Hono would never fire.

Cloudflare → `euquarter.eu` → **Rules → Redirect Rules**, one rule:

| Field | Value |
| --- | --- |
| When incoming requests match | `http.host eq "www.euquarter.eu"` |
| Type | Dynamic |
| Status code | 301 |
| Target URL | `concat("https://euquarter.eu", http.request.uri.path)` |
| Preserve query string | on |

The API equivalent (needs *Zone → Rules & Configuration → Single Redirect → Edit*):

```
PUT /zones/{zone_id}/rulesets/phases/http_request_dynamic_redirect/entrypoint
```

## What this originally looked like

When the plan below was written the zone sat in Cloudflare with status **pending**,
waiting on a nameserver change at **easyhost.be**. Cloudflare wanted:

```
alexis.ns.cloudflare.com
annabel.ns.cloudflare.com
```

easyhost had:

```
ns1.easyhost.be
ns2.easyhost.be
ns3.easyhost.be
```

> **The mail records were the risk.** `euquarter.eu` hosts live email at MailProtect
> (Combell). Flipping the nameservers before those records existed in Cloudflare would
> have stopped inbound mail. Section 2 had to be done *before* Section 3.

---

## Section 1 — easyhost: what to change

In the easyhost control panel for `euquarter.eu`:

### 1a. Delete the web forwarding rules

| Rule | Current target | Action |
| --- | --- | --- |
| `euquarter.eu` | `https://veeckmans.be` | **Delete** |
| `www.euquarter.eu` | `https://veeckmans.be` | **Delete** |

Today the domain redirects to `veeckmans.be`. Once the site is served by the Worker, that
redirect must go — otherwise visitors keep getting bounced to the old site.

> If you would rather keep the redirect for now and only launch the new site on a
> subdomain, say so before flipping DNS; the plan below assumes the apex becomes the site.

### 1b. Change the nameservers

**NS-records beheren** → replace all three easyhost nameservers with the two Cloudflare ones:

```
alexis.ns.cloudflare.com
annabel.ns.cloudflare.com
```

Leave every other easyhost record in place for now — they become inert once DNS moves,
and they are your rollback if something is wrong.

---

## Section 2 — Cloudflare: verify the records exist *before* switching

Open **Cloudflare → euquarter.eu → DNS → Records** and confirm these are present.
Cloudflare's import scan usually copies them when the zone is created, but **verify** —
do not assume.

| Type | Name | Content | Proxy |
| --- | --- | --- | --- |
| MX | `@` | `mx.mailprotect.be` priority **10** | n/a |
| MX | `@` | `mx.backup.mailprotect.be` priority **50** | n/a |
| TXT | `@` | `v=spf1 mx include:_spf.relay.mailprotect.be ~all` | n/a |
| TXT | `_dmarc` | `v=DMARC1;p=none;` | n/a |
| CNAME | `mail` | `pop3.mailprotect.be` | **DNS only** (grey) |
| CNAME | `autoconfig` | `autoconfig.mailprotect.be` | **DNS only** (grey) |
| CNAME | `autodiscover` | `autodiscover.mailprotect.be` | **DNS only** (grey) |
| SRV | `_autodiscover._tcp` | `1 443 autodiscover-s.mailprotect.be` | n/a |
| SRV | `_imaps._tcp` | `1 993 imap.mailprotect.be` | n/a |
| SRV | `_pop3s._tcp` | `1 995 pop.mailprotect.be` | n/a |
| SRV | `_submission._tcp` | `1 587 smtp-auth.mailprotect.be` | n/a |
| A | `ftp` | `217.21.190.175` | **DNS only** (grey) |

Notes:

- **SRV format is `priority weight port target`.** The easyhost listing shows
  `1 443 autodiscover-s.mailprotect.be` — that is two fields where three are expected.
  Copy the exact values from easyhost's SRV editor rather than reconstructing them.
- **Never proxy mail records.** The orange cloud on `mail`, `autoconfig` or `autodiscover`
  breaks the mail clients. Leave them grey.
- **Copy the SPF string verbatim** — including the `a` mechanism:
  `v=spf1 mx a include:_spf.relay.mailprotect.be ~all`. The `a` mechanism authorises the
  apex A record, which will become a Cloudflare address that sends no mail, so it is
  harmless. Changing two things at once during a mail migration is how you end up unable
  to tell which one broke delivery. Tidy the SPF *after* mail is confirmed working.
- Keep `ftp` only if you still use easyhost FTP hosting. If not, skip it.

### The old A records

`euquarter.eu` and `www` currently point at `217.19.237.54` (easyhost web hosting).
**Delete those two A records** — the Worker binding creates its own. Leaving them means
the apex keeps resolving to the old server.

---

## Section 3 — Flip the nameservers at easyhost

Only once Section 2 is verified.

Cloudflare then checks periodically and emails you when the zone goes **active**.
Typically minutes; can take a few hours; easyhost may also enforce a delay.

---

## Section 4 — Attach the domain to the Worker *(done)*

Both hosts are bound to the `euquarter` Worker as Custom Domains:

**Cloudflare → Workers & Pages → euquarter → Settings → Domains & Routes → Add
→ Custom domain** for both:

```
euquarter.eu
www.euquarter.eu
```

This created the DNS records automatically and provisioned the certificates. The apex is
the canonical host; `www` 301-redirects to it (see "The redirect rule" above), so the
site does not answer on two hosts.

---

## Section 5 — Verify

All of the below passed on 2026-12-10:

```bash
# Nameservers now Cloudflare?
dig +short NS euquarter.eu          # alexis.ns / annabel.ns.cloudflare.com

# Mail records survived?
dig +short MX euquarter.eu          # mx.mailprotect.be, mx.backup.mailprotect.be
dig +short TXT euquarter.eu         # v=spf1 mx a include:_spf.relay.mailprotect.be ~all
dig +short TXT _dmarc.euquarter.eu  # v=DMARC1;p=none;

# Does the site answer on the real domain?
curl -sI https://euquarter.eu       # 200
curl -s https://euquarter.eu/api/health   # {"ok":true,...}

# Does www redirect to the apex?
curl -sI https://www.euquarter.eu   # 301 -> https://euquarter.eu/
```

Still worth doing once by hand: send a test email to a `@euquarter.eu` address and
confirm it arrives.

---

## Rollback

If mail breaks, put the easyhost nameservers back (`ns1/ns2/ns3.easyhost.be`). The old
records are untouched there, so service resumes at the next TTL expiry. Nothing in
Cloudflare is destroyed by switching back.

---

## Token permissions

The API token lives in `.env.cloudflare` (git-ignored) as `CLOUDFLARE_API_TOKEN`, with
`CLOUDFLARE_ACCOUNT_ID` beside it. It is scoped to the `euquarter.eu` zone and needs:

| Permission group | Access | Used for |
| --- | --- | --- |
| Workers Scripts | Edit | `wrangler deploy` |
| D1 | Edit | `wrangler d1 migrations apply --remote` |
| DNS | Read (+ Edit to change records) | inspecting records |
| Zone | Read | zone metadata |
| Zone Settings | Read + Edit | zone configuration |
| **Rules & Configuration → Single Redirect** | **Edit** | the `www` 301 redirect |

Without *Single Redirect: Edit*, `GET /zones/{id}/rulesets` returns **403 Authentication
error** and the redirect rule cannot be created or read. That was the blocker when this
document was first written; the permission is now granted.

Note: a redirect **cannot** be done in the Worker instead. `wrangler.jsonc` sets
`run_worker_first: ["/api/*"]`, so the Worker never receives ordinary page requests —
only the asset server does. A Hono-level redirect would never fire.
