# wolfflogic.com

Static Astro site: plain-English expat guides + free calculators, monetized via Etsy, affiliates and (later) ads.

## Run locally
```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs dist/
```

## Where things live
| What | File |
|---|---|
| Etsy links, affiliate links, analytics token, newsletter form | `src/config/site.ts` (**the only file you edit for links**) |
| Articles | `src/content/nl/<pillar>/<slug>.md` → `/nl/<pillar>/<slug>/` |
| Article template | `src/content/nl/_TEMPLATE.md` |
| Calculator rates (update every January) | `RATES` at the top of `src/components/KostenKoperCalc.astro` |
| Styles / colours | `src/styles/global.css` |

Pillars: `money-tax`, `buying-renting`, `family-pensions`. Tools are pages in `src/pages/nl/tools/`.

## Reel → article in ~15 minutes
1. `npm run new -- money-tax zorgtoeslag-2026`
2. Paste your Reel script under the headings and expand it with a worked example and a table.
3. Fill the frontmatter: `tldr` (3–4 key numbers), `youtubeId`, `products`, `affiliates`, `sources`.
4. Set `draft: false`, commit, push → live in about a minute.

### Videos in articles
- `instagramUrl:` → the Reel plays **on the page** after a tap. Nothing from Instagram/Meta loads before that tap,
  so there are no cookies and no consent banner, and the page stays fast. A "Join the discussion / Follow" line goes under it.
- Cover image: `npm run cover -- "path\to\reel.mp4" https://www.instagram.com/reel/CODE/` saves `public/images/reels/CODE.webp`,
  which is used automatically. No cover → branded Wolff Logic card.
- `youtubeId:` (optional) → YouTube plays instead, because Google can show YouTube videos in search results; the Instagram link stays underneath.
  Add `mainVideo: instagram` to force the Reel anyway.

The layout adds everything else automatically: key-numbers box, click-to-play video, Etsy box after the summary and at the end,
affiliate boxes (only those with a URL filled in), sources, disclaimer, newsletter, related articles, Article/Breadcrumb/Video schema, sitemap.

## Deploy (Cloudflare Pages, free, commercial use allowed)
1. Push this folder to a GitHub repo.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repo.
3. Framework preset **Astro**, build command `npm run build`, output `dist`.
4. Custom domains → add `wolfflogic.com` and `www.wolfflogic.com` (one-click if the domain is on Cloudflare).
5. Analytics → Web Analytics → add site → paste token into `ANALYTICS.cloudflareToken`.
6. Google Search Console → add domain property → submit `https://wolfflogic.com/sitemap-index.xml`.

## Launching Spain
Uncomment the `es` collection in `src/content.config.ts`, copy `src/pages/nl/` → `src/pages/es/` (swap `'nl'` for `'es'`),
set Spain `live: true` in `COUNTRIES`, and remove the `/es/` filter in `astro.config.mjs`.

## Before turning on AdSense
EU visitors need a Google-certified consent banner (TCF CMP, e.g. Google's own "Privacy & messaging" or Cookiebot) **before** ads load.
Update `/privacy/` at the same time.

## Yearly maintenance (first week of January)
- Update `RATES` in the calculator and the `taxYear`/numbers in each article; set `updated:` in frontmatter.
- Search the repo for `VERIFY` comments.
