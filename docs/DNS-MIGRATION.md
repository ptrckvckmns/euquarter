# Moving `euquarter.eu` to Cloudflare

The zone already exists in Cloudflare (status **pending**) and is waiting on a nameserver
change at **easyhost.be**. Nothing else can go live on the domain until that happens.

Cloudflare wants:

```
alexis.ns.cloudflare.com
annabel.ns.cloudflare.com
```

easyhost currently has:

```
ns1.easyhost.be
ns2.easyhost.be
ns3.easyhost.be
```

> **The mail records are the risk.** `euquarter.eu` hosts live email at MailProtect
> (Combell). If you flip the nameservers before those records exist in Cloudflare,
> inbound mail stops. Do Section 2 *before* Section 3.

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

## Section 4 — Attach the domain to the Worker

Once the zone is active, bind the Worker to the apex and `www`:

**Cloudflare → Workers & Pages → euquarter → Settings → Domains & Routes → Add
→ Custom domain** for both:

```
euquarter.eu
www.euquarter.eu
```

This creates the DNS records automatically and provisions the certificate.
Pick one canonical host and redirect the other (Cloudflare → Rules → Redirect Rules),
so the site does not answer on two hosts.

---

## Section 5 — Verify

```bash
# Nameservers now Cloudflare?
dig +short NS euquarter.eu

# Mail records survived?
dig +short MX euquarter.eu
dig +short TXT euquarter.eu
dig +short TXT _dmarc.euquarter.eu

# Does the site answer on the real domain?
curl -sI https://euquarter.eu | head -1
curl -s https://euquarter.eu/api/health
```

Then send yourself a test email to a `@euquarter.eu` address and confirm it arrives.

---

## Rollback

If mail breaks, put the easyhost nameservers back (`ns1/ns2/ns3.easyhost.be`). The old
records are untouched there, so service resumes at the next TTL expiry. Nothing in
Cloudflare is destroyed by switching back.

---

## What I could not do

The API token in use can read Workers, D1, DNS zones, Worker routes and Worker custom
domains, but **`GET /zones/{id}/dns_records` returns 403 Authentication error** — the token
has no *DNS: Edit* permission. So the records in Section 2 must be created by you in the
dashboard, or the token needs that permission added first.
