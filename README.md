# Super Guide Japan

Multilingual (EN / 日本語 / नेपाली / हिन्दी) static guide portal for travelling and
living in Japan. No build step, no dependencies — plain HTML + Tailwind CDN, so it
deploys to GitHub Pages, Netlify or Cloudflare Pages by pushing the repo.

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

---

## Turning the revenue on

Everything monetisable is driven from **one file: [`js/config.js`](js/config.js)**.
No HTML edits are needed. Anything left blank degrades gracefully — an unconfigured
affiliate link renders as plain text rather than a dead anchor, an unconfigured phone
number hides its button, and disabled ad slots take up no space.

Do these in order; the list is sorted by revenue per hour of effort.

### 1. Lead capture — do this first (highest value)

The consultation form previously had no `action`, so **every lead submitted was
silently discarded.** It now posts to `forms.consultation`.

1. Create a form at [formspree.io](https://formspree.io) (free tier: 50 submissions/month).
2. Paste the endpoint into `forms.consultation` in `js/config.js`.
3. Do the same for `forms.newsletter`.

Until an endpoint is set the form falls back to opening a `mailto:` — usable, but it
loses maybe half of submissions, so this is worth ten minutes.

### 2. Services pricing

`services.html` now lists fixed prices (¥4,500–¥15,000) plus a ¥7,900/month retainer.
**Edit those numbers to match what you actually charge** before going live — they are
researched placeholders, not a quote. Update the matching `Offer` values in the
`ProfessionalService` JSON-LD block in the same file so Google shows correct prices.

The retainer is the only recurring line on the site; one subscriber is worth roughly
as much per year as 15 affiliate card signups.

### 3. Affiliate programmes

Apply to these, then paste each URL into `affiliates.*.url`. The `payout` note on each
entry records the going rate so you can prioritise.

| Programme | Where it earns | Indicative payout |
|---|---|---|
| Rakuten Card | `rakuten-card-points-guide.html`, homepage | ¥3,000–8,000 / approved card |
| Wise | visa costs, housing, banking guides | £10–50 / first transfer |
| Airalo / Ubigi (eSIM) | SIM & banking guide | 10–15% of order |
| Klook / KKday | theme parks, must-visit spots | 2–8% of booking |
| Agoda / Booking.com | budget hotels & onsen | 4–7% of stay |

Links are rendered with `rel="sponsored nofollow noopener"` and `target="_blank"`, and
a visible disclosure is injected automatically on any page carrying a live one — both
required for FTC compliance and for staying in Google's good books.

### 4. Analytics

Set `analytics.plausible` (cookieless, needs no consent banner) or `analytics.ga4`.
Nothing loads while both are blank, so a fresh clone makes zero third-party requests.

Conversion events already wired: `affiliate_click` (with partner + page),
`lead_submitted`, `newsletter_signup`, `service_interest`, `language_change`.
These tell you which guide earns — without them you are guessing.

### 5. Display ads (last)

Leave `ads.enabled: false` until AdSense approves the domain; thin or ad-heavy pages
get rejected. On approval set `ads.publisherId`, flip `enabled`, and put the same ID in
`ads.txt`. Slots are already placed mid-article in every guide.

---

## Architecture

| File | Role |
|---|---|
| `js/config.js` | All IDs, URLs, prices, endpoints. The only file to edit to go live. |
| `js/site.js` | Affiliate resolution, analytics, forms, contact hydration, ad slots. |
| `js/i18n.js` | Four-language dictionary + runtime switcher. |
| `sitemap.xml` / `robots.txt` | Regenerate the sitemap when you add a guide. |

Every page carries meta description, canonical, `hreflang` for all four languages,
Open Graph / Twitter cards and JSON-LD (`Article` + `BreadcrumbList` on guides,
`ProfessionalService` with priced offers on services).

### Adding a guide

Copy an existing file in `guides/`, then add the URL to `sitemap.xml` and a link in the
footer block of each page. Keep the `data-ad-slot` div and the "Read next" nav — internal
links are what make new guides rank.

### Known trade-off

Tailwind is loaded from the CDN. That costs roughly 300–400ms on first paint and prints
a console warning. It keeps the zero-build deploy, which is the right call at this size;
if traffic grows enough for Core Web Vitals to affect rankings, switch to the Tailwind
CLI and ship a compiled stylesheet.
