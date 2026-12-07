# Ayer Photo Booth — ayerphotobooth.com

Miami photo booth rentals, an Xpress Entertainment company. Static
[Astro](https://astro.build) site hosted on **Cloudflare Pages**, with one Pages
Function for the quote form.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
npm test         # quote-form function tests
```

## Where things live

| What | File |
|---|---|
| Phone, email, socials, The Knot rating | `src/data/site.ts` |
| Booth lineup, **starting prices**, included list, add-ons | `src/data/booths.ts` |
| Event pages (weddings, quinces, corporate…) | `src/data/events.ts` |
| FAQ | `src/data/faqs.ts` |
| Quote form page | `src/pages/get-a-quote.astro` |
| Quote form handler (→ GoHighLevel) | `functions/api/quote.js` |
| Old WordPress URL redirects | `public/_redirects` |
| Styles (teal + charcoal design system) | `src/styles/global.css` |

### Prices

Each booth in `src/data/booths.ts` has `startingAt` (the public 2-hour
"Starting at $___" / "from $___" figure) and optional `packages` for the
2 / 3 / 4 hour rates on the pricing page. Set `startingAt` to `null` to show
"Custom quote". Site-wide `EXTRA_HOUR_FROM` and `DEPOSIT_PERCENT` live in the
same file.

### Photos

- Booth/marketing photos: `public/images/booth/`
- Gallery: `public/images/gallery/`. The gallery page picks up every
  `<prefix>-NN.jpg` automatically (`lux-photo-booth-`, `glam-photo-booth-bw-`,
  `classic-photo-booth-strip-`, `custom-photo-booth-design-`). Add a `.webp`
  twin with the same name and it is served to browsers that support it.
- The 360, Mirror and Roaming booths show a branded placeholder graphic until a
  photo is set: put a file in `public/images/booth/` and set that booth's
  `image` and `imageAlt` in `booths.ts`.

## Cloudflare Pages setup

1. Workers & Pages → Create → Pages → Connect to Git → `djdrewofficial/ayerphotobooth`.
2. Build settings: framework **Astro**, build command `npm run build`, output `dist`.
   Environment variable `NODE_VERSION` = `22`.
3. Variables and Secrets (Production and Preview):

   | Name | Type | Purpose |
   |---|---|---|
   | `GHL_WEBHOOK_URL` | Secret | **Required.** GoHighLevel inbound-webhook URL the quote form posts to. Without it the form says "temporarily unavailable" and asks people to call. |
   | `PUBLIC_TURNSTILE_SITE_KEY` | Plain (build) | Optional. Cloudflare Turnstile site key; shows the anti-spam widget. |
   | `TURNSTILE_SECRET_KEY` | Secret | Optional. Turnstile secret; turns on server-side verification. Set both or neither. |
   | `PUBLIC_GA4_ID` | Plain (build) | Optional. Google Analytics 4 measurement ID. |
   | `PUBLIC_CLARITY_ID` | Plain (build) | Optional. Microsoft Clarity project ID. |

4. Custom domains → add `ayerphotobooth.com` and `www.ayerphotobooth.com`
   (redirect www → apex with a Bulk Redirect or a Redirect Rule).

### GoHighLevel webhook

Create a workflow with the **Inbound Webhook** trigger, copy its URL into
`GHL_WEBHOOK_URL`, then submit one test quote so GHL learns the fields. The
payload is JSON:

`first_name, last_name, full_name, email, phone, event_date (YYYY-MM-DD),
event_type, booth_hours, venue, guest_count, booths, message, sms_consent
(true/false), sms_consent_text, brand ("Ayer Photo Booth"), source, tags[],
page, submitted_at`

Map them to the contact / opportunity and add your notification steps.

## Launch checklist

- [ ] Cloudflare Pages project builds from `main`
- [ ] `GHL_WEBHOOK_URL` set, test quote arrives in GoHighLevel
- [ ] Turnstile keys set (recommended)
- [ ] Domain moved to Cloudflare Pages; check `/frequently-asked-question/` → `/faq/`
- [ ] Submit `https://ayerphotobooth.com/sitemap-index.xml` in Google Search Console
