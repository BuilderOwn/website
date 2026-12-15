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

## Site layout

| Path | Page |
| --- | --- |
| `/` | Home |
| `/hosting/` | "We run it for you": hosted setup offer, founding partners, no go-live guarantee. Buttons go to `/onboard/` |
| `/onboard/` | Onboarding: step 1 is the "Hosting and setup" lead form from app.builderown.com (iframe; leads land as New Lead jobs, source Website, in BuilderOwn's own company), step 2 is Jacob's Google Calendar booking page ("30 min with Jacob", embedded), then the 10 steps to go-live with You / Us / Time for each. "Start onboarding" in the nav points here. Passes utm_source and utm_campaign to the iframe |
| `/onboard/share-access/` | How customers give us access to their old software (add a user, make a key, or export), our rules, and "Moving from X" steps per tool with links to each vendor's help pages. The only page allowed to name competitor tools |
| `/community/` | Feedback, feature requests, code suggestions. Feedback form is Netlify Forms (form name `feedback`), thanks at `/community/thanks/`. Links to the public repo `github.com/BuilderOwn/community` (issues with forms, Discussions on) |
| `/product/` | Core CRM and add-ons |
| `/get-started/` | Install and run guide (repo link `github.com/BuilderOwn/builderown` is a placeholder until the code is public) |
| `/demo/` | Demo hub |
| `/demo/request/` | Get a demo login form (Netlify form `demo-request`, also posts to the demo server API in `assets/demo-request.js`); thanks at `/demo/request/thanks/`. The header button "Get a demo login" points here. Trade pages link `?trade=<value>` |
| `/demo/terms/` | Demo terms for demo logins |
| `/demo/proposal-builder/` | Interactive Proposal Builder demo, sample data only (fictional "Tallow Creek Contracting", `tallowcreek.example`). The Proposal Builder is an add-on in final testing: label it that way everywhere until it ships |
| `/for/` and `/for/<trade>/` | Who it's for: roofing (where we started; drone hero, og-roofing.png), gutters, siding, windows-and-doors, insurance-restoration, remodeling (honest limits), door-to-door. The hub and home carry a "Not built for yet" block |
| `/guides/choosing-a-contractor-crm/`, `/guides/choosing-a-roofing-crm/` | Buyer's guides (contractor and roofing) |
| `/about/` | About BuilderOwn (founder story to come; placeholder comment marks where it goes) |
| `/privacy/`, `/terms/` | Website privacy policy and terms of use (not legal advice; have a lawyer review before paid customers) |
| `/contact/` | "Talk to us" general contact form (Netlify Forms, form name still `early-access`), thanks page at `/contact/thanks/` |
| `/404.html` | Not found |

- `assets/chrome.css`: header and footer (own class names and `--bo-*` variables so demo pages can use them without clashes), plus the self-hosted Inter font.
- `assets/site.css`: everything else on the regular pages. Colors are the CRM's tokens (navy `#1d2c42`, copper `#ad5f1a`).
- `assets/site.js`: phone menu, the Copy buttons on code blocks, and first-touch lead source (utm tags, landing page, outside referrer in sessionStorage, no cookies) copied into hidden fields on every form.
- No inline scripts: the CSP in `netlify.toml` blocks them. New scripts go in `assets/*.js`.
- Copy rules: no em dashes, no prices, no competitor names except `/onboard/share-access/`, open-source license in future tense until the code is public, and the Financial and Proposal Builder add-ons named as add-ons.
- The header and footer are repeated in every page. Change them in all pages together.
- The Proposal Builder demo carries its own styles and script; it loads `chrome.css` only.
- The lead form URL, booking link and community repo are constants at the top of the generator (`LEADFORM`, `BOOKING`, `GH`). If the CRM form gets a new link, change `LEADFORM`.
- Netlify Forms needs **form detection** turned on (Netlify: Project configuration, Forms). Submissions show under Forms and can be emailed to jacob@builderown.com.

## Still to do

- Submit `/sitemap.xml` in Search Console once the site is live.
- Point the install guide at the real public repo when the CRM code is released, and remove the "code goes public soon" note on `/get-started/`.
- More demos (job board, door knocking map, automations).
- Netlify: turn on email notifications for the `feedback` form so it reaches jacob@builderown.com.
- When the code goes public, point "Suggest code" on `/community/` at the code repo and add the contributor agreement bot.

## Demo requests before the demo server's sign-up endpoint is live
Every request lands in Netlify Forms (form `demo-request`) and emails Jacob. Until automatic sandboxes pass the end-to-end check, answer each one within one business day with a booking link for a walkthrough. Don't hand out the shared demo logins to people you haven't talked to: prospects there can see each other's typing, and texting and email aren't locked off. Before acting on a Netlify entry, check BuilderOwn's pipeline: a request that timed out on the website may still have made a sandbox.

## When the demo server's sign-up endpoint goes live
- Done Dec 14, 2026: the public Turnstile site key is in `assets/demo-request.js` (`TURNSTILE_SITE_KEY`, widget "BuilderOwn website forms", hostname builderown.com). The secret key goes only on the demo server.
- Change "We email your login, within one business day at most" back to "Your login comes by email in minutes" (and "We email you within one business day at most" back to the login wording) on /, /demo/, /demo/request/ (page text and meta) and /onboard/, but only after a real request has gone end to end.

## License
The code will be released under AGPL-3.0 (decided Dec 14, 2026; it replaced the earlier Apache 2.0 plan). The footer, /product/, /terms/ and the home and roofing FAQs say so. Keep them in step if the license changes.
