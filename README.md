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

The consultation form originally had no `action`, so **every lead submitted was
silently discarded.** It now posts to a backend, and until one is configured it
falls back to opening a `mailto:` — usable, but it loses a large share of
submissions on mobile.

**Recommended: Google Sheets + auto-reply.** Free, no server, ~10 minutes.
Every submission lands in a Google Sheet, you get an email you can reply to
directly, and the visitor gets an auto-reply in whichever of the four languages
they were reading. Full instructions:
**[`google-apps-script/README.md`](google-apps-script/README.md)**.

Then set one value in `js/config.js`:

```js
forms: { endpoint: 'https://script.google.com/macros/s/AKfy.../exec' }
```

That single endpoint serves both the consultation form and the newsletter.

Note the quota: a free `gmail.com` account sends 100 emails/day, which is about 50
submissions in the default mode or ~99 in digest mode. Leads are always written to
the sheet even if email sending fails, so the cap never costs you one.

*Alternative:* leave `endpoint` empty and set `forms.consultation` /
`forms.newsletter` to [Formspree](https://formspree.io) endpoints instead. Simpler
to set up, but no auto-reply and no spreadsheet.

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

**Residents audience** (guides):

| Programme | Where it earns | Indicative payout |
|---|---|---|
| Rakuten Card | `rakuten-card-points-guide.html`, homepage | ¥3,000–8,000 / approved card |
| Wise | visa costs, housing, banking guides | £10–50 / first transfer |
| Airalo / Ubigi (eSIM) | SIM & banking guide, travel hub | 10–15% of order |

**Travellers audience** (`travel.html`) — 25 placements across 15 partners:

| Programme | Section | Indicative payout |
|---|---|---|
| Viator / GetYourGuide | Tours & day trips | ~8% of tour value (highest rate) |
| HIS Visit Japan | Tours & day trips | Japan-based agency, own-operated tours |
| Veltra | Tours & day trips | ~3–6%, rural coverage |
| Klook / KKday | Attraction tickets | 2–8% of booking |
| Trip.com | Flights, Shinkansen, hotels | ~2–4% hotels, ~1–2% flights |
| JR Pass | Rail | ~3–5% of a ~¥50,000 pass |
| Agoda / Booking / Rakuten Travel | Hotels & ryokan | 2–7% of stay |
| Transfers / luggage / insurance | Arrival essentials | insurance ~10–20%, and recurs |

**Shoppers audience** (`shop.html`) — 16 placements:

| Programme | Category | Note |
|---|---|---|
| Rakuten Ichiba | everything | Widest authentic-goods catalogue; fill this first |
| Amazon Japan | everything | Fastest international shipping |
| ZenMarket / Buyee | proxy buying | Required for Yahoo! Auctions, Mercari, workshop sites |
| Etsy | kintsugi, vintage kimono | Japanese artisans selling direct in English |
| Category keys | dolls, tea, kintsugi, katana, kimono, washi, Chiikawa, knives | Point at a marketplace category page or a specialist retailer |

Filling just `rakutenichiba` and `amazonjp` makes most of the shop page clickable,
because the category keys can point at category pages on those same marketplaces.

Seasonality matters here: Hina dolls sell in January–February only (Hinamatsuri is
3 March), and shincha sells in spring. Plan those two pushes around the calendar.

**Learners audience** (`learn.html`) — 15 placements:

| Programme | Note |
|---|---|
| Preply / italki | Tutors. Preply pays up to ~$100 per acquired student — the highest on the site |
| Go! Go! Nihon | Language school placement; feeds straight into your visa services |
| WaniKani / Bunpro / JapanesePod101 | Subscriptions, so they recur |
| DeepL / Claude / Perplexity / Notion / Grammarly | AI tools; DeepL fits this audience best |
| Coursera / Udemy | 10–45% of course value |

**Earners audience** (`earn.html`) — 16 placements, and the highest intent on the site:

| Programme | Note |
|---|---|
| Furusato nozei | Large baskets, and December is the whole season |
| Rakuten / Mercard / PayPay / Epos cards | Per approved card — the best per-conversion payout |
| SIM switching (MNP), Rakuten Mobile, MVNOs | Carrier campaigns; the audience switches yearly |
| Hapitas / Moppy / Chobirich | Point sites pay a share of referee earnings, so they compound |
| Uber Eats / CrowdWorks / Macromill | Side income; see the visa note on the page |
| Rakuten / SBI Securities | Account bonuses only — the page carries a not-financial-advice disclaimer |

Apply to Viator and GetYourGuide first — they pay roughly double the ticket platforms
on a much larger average order.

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
| `google-apps-script/` | Form backend: writes to Google Sheets, emails you, auto-replies to the visitor. |
| `js/site.js` | Affiliate resolution, analytics, forms, contact hydration, ad slots. |
| `js/i18n.js` | Four-language dictionary + runtime switcher. |
| `sitemap.xml` / `robots.txt` | Regenerate the sitemap when you add a guide. |

Every page carries meta description, canonical, `hreflang` for all four languages,
Open Graph / Twitter cards and JSON-LD (`Article` + `BreadcrumbList` on guides,
`ProfessionalService` with priced offers on services).

### The travel hub

`travel.html` is the main page for the traveller audience, organised by booking intent
(tours → tickets → rail → stays → arrival essentials) rather than by provider, with a
comparison table explaining which platform to use for what.

To add a provider: add a key to `affiliates` in `js/config.js`, then reference it as
`href="#yourkey"` anywhere in the HTML. No other wiring is needed.

### The shop hub

`shop.html` sells authentic Japanese goods. The buying guidance *is* the conversion
mechanism: readers are nervous about fakes and about shipping, so each category leads
with how to identify a genuine piece before it links anywhere.

Two sections are deliberately cautious and should stay that way:

- **Katana.** Iaito, modern shinken and antique nihonto have different legal status,
  and antiques need a Japanese export permit. The page says so before the buy button.
- **Kintsugi.** Beginner kits are usually synthetic resin and not food safe. Saying so
  prevents the returns and complaints that would otherwise follow.

### Learn and Earn hubs

`learn.html` covers Japanese study platforms, tutors, schools and AI tools.
`earn.html` covers the Japanese points economy — furusato nozei, credit cards,
SIM switching, point sites and side income.

Three things on these pages are deliberate and should stay:

- **`earn.html` warns against applying for several credit cards at once.** We are
  paid per approval, so the incentive runs the other way; a cluster of
  applications gets you auto-rejected for about six months.
- **The side-income section leads with visa rules**, because student and
  dependent visa holders need permission before any paid work. Point earning is
  not work and is called out as unaffected.
- **The brokerage entries carry a not-financial-advice disclaimer** and point only
  at the signup bonus.

### Adding a guide

Copy an existing file in `guides/`, then add the URL to `sitemap.xml` and a link in the
footer block of each page. Keep the `data-ad-slot` div and the "Read next" nav — internal
links are what make new guides rank.

### Known trade-off

Tailwind is loaded from the CDN. That costs roughly 300–400ms on first paint and prints
a console warning. It keeps the zero-build deploy, which is the right call at this size;
if traffic grows enough for Core Web Vitals to affect rankings, switch to the Tailwind
CLI and ship a compiled stylesheet.
