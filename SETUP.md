# builderown.com setup

How the BuilderOwn marketing site is wired. Read this before building or deploying.

## How a change goes live

1. Edit files in this repo (`BuilderOwn/website`, branch `main`).
2. Push to `main`.
3. Netlify builds and publishes automatically, usually within a minute.

There is no build step right now: Netlify publishes the repo root as-is (`netlify.toml` → `publish = "."`). If you add a framework (Astro, Next, Vite, etc.), update `netlify.toml` with the build command and publish directory in the same commit.

## Stack

| Piece | Where | Notes |
| --- | --- | --- |
| Domain | Namecheap (account `Jqkoyle`) | Registered 2026-12-11, auto-renew on, privacy on. Registrant org: Koyle Industries L.L.C. |
| DNS | Namecheap BasicDNS (Advanced DNS tab) | Records below. Not using Netlify DNS. |
| Hosting | Netlify, team "No Middleman Home Services", project `builderown` | Free plan. Default URL builderown.netlify.app. HTTPS via Let's Encrypt, auto-renews. |
| Repo | GitHub `BuilderOwn/website` | **Public** (Netlify's free plan can't deploy private org repos). Don't commit secrets. Netlify GitHub app has access to this repo only. |
| Email | Google Workspace, builderown.com is a *user alias domain* of nomiddlemanhomeservices.com | jacob@builderown.com lands in Jacob's existing inbox. Every Workspace user gets an @builderown.com alias. |
| Analytics | Cloudflare Web Analytics (Jacob's Cloudflare account) | Cookie-free, no consent banner needed. Snippet is at the bottom of `index.html`; keep it on every page. |
| Search | Google Search Console, Domain property `builderown.com` | Verified via the DNS TXT record. Submit `/sitemap.xml` here once the site has one. |

## DNS records (Namecheap)

| Type | Host | Value | Purpose |
| --- | --- | --- | --- |
| ALIAS | @ | apex-loadbalancer.netlify.com | Site (root) |
| CNAME | www | builderown.netlify.app | Site (www redirects to root) |
| MX | @ | smtp.google.com (priority 1) | Gmail |
| TXT | @ | `v=spf1 include:_spf.google.com ~all` | SPF |
| TXT | google._domainkey | `v=DKIM1; k=rsa; p=…` (from Google Admin) | DKIM, signing on |
| TXT | _dmarc | `v=DMARC1; p=quarantine; rua=mailto:jacob@builderown.com` | DMARC |
| TXT | @ | `google-site-verification=…` | Workspace + Search Console verification. Do not delete. |

Only one SPF record is allowed. If another service ever needs to send as @builderown.com (CRM emails, a newsletter tool), add its `include:` to the existing SPF record instead of creating a second one.

## Rules for the site build

- Primary domain is `https://builderown.com` (no www). Use it for canonical URLs, Open Graph URLs and the sitemap.
- Keep the Cloudflare analytics snippet on every page.
- Security headers live in `netlify.toml`; extend that file, don't remove them.
- No competitor CRM names in copy. No No Middleman branding: BuilderOwn stands on its own.
- Contact address on the site: jacob@builderown.com.

## Still to do (not part of this setup)

- The real site (Claude Code).
- `sitemap.xml` and `robots.txt`, then submit the sitemap in Search Console.
- Optionally: favicon, social share image, a contact or waitlist form (Netlify Forms works on the free plan).
