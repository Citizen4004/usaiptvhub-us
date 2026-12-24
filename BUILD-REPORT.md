# BUILD-REPORT — USA IPTV Hub (`usaiptvhub.us`)

Production static site built with **Astro 5** (`output: 'static'`, `trailingSlash: 'always'`, `@astrojs/sitemap`). Competes directly against `usaiptvhub.com` with original copy targeting the United States (`en-US`).

- **Build command:** `npm run build`
- **Built pages:** 38 static HTML pages + `sitemap-index.xml`, `robots.txt`, `llms.txt`, `404.html`
- **Launch scope:** 14 core/legal pages + 3 blog category hubs + 1 blog hub + 20 new Week-1 blog posts (14 mirrored reference posts queued for Week 2 in `BLOG-QUEUE.md`, **not published at launch**)
- **Never published:** `BUILD-PROMPT.md`, `BUILD-REPORT.md`, `BLOG-QUEUE.md` live outside `src/` and `public/` and are excluded from `dist/`.

---

## 1. Keyword Gap Notes (Section 0D)

Source files analyzed:
- `reference-main-keywords.csv` (`iptv app for firestick`, `best iptv app for firestick`, `iptv usa channels`, `xiaomi mi box setup`, `tivimate epg not updating`, `iptv pay`)
- `Keyword Gap Missing 1.png` & `Keyword Gap Missing 2.png` (`usaiptvhub.com` ranking 0 vs competitors)
- 9 Semrush blog CSV exports pooled into 1,379 unique keywords (`BLOG-QUEUE.md`)

| Keyword | Current leaders / SERP context | Gaps | How our page covers them |
| --- | --- | --- | --- |
| `iptv subscription` / `iptv subscribe` (8.1K / 1.9K) | Third-party IPTV sites & YouTube TV/Fubo guides | Opaque pricing, missing simultaneous device tables | `/iptv-subscription/` + `/pricing/` publish complete 1–5 device tables, M3U/Xtream/MAG format guide, and FAQ schema |
| `iptv in usa` / `iptv provider usa` / `buy iptv usa` (880 / 480 / 260) | Generic aggregator lists & vMVPD reviews | Little US-specific bandwidth, time zone, or 60 fps sports testing guidance | `/` and `/iptv-usa/` cover US local affiliates, East/West feeds, 60 fps sports, FCC speed table, and `<dl>` fact grid |
| `iptv usa channels` (140, ref pos 23) | Thin static channel pages | Unsearchable text walls that freeze on mobile | `/channels/` ships an instant client-side searchable directory with category filter while keeping all sample feeds in server HTML |
| `public iptv playlist` (12.1K) | GitHub mirrors & paste sites | Never explains RFC 8216 token rotation, geo-blocks, or safe player checks | Launch post `/guides/public-iptv-playlist/` covers mechanics, safety rules, and comparison table with credible sources |
| `tivimate premium` / `tivimate downloader code` (5.4K / 1.9K) | Random APK mirrors & outdated blog posts | Unverified shortcodes and missing PC activation instructions | Dedicated posts citing official `tivimate.com`, shortcode `272483`, Google Play Companion, and desktop activation steps |

---

## 2. Real 5-Gram Text Overlap Audit (Core Pages vs `usaiptvhub.com`)

Limit: core pages under ~30% overlap. All pages compared on `<main>` extracted text:

| Built Page | 5-Gram Overlap | Word Count (`<main>`) | Status |
| --- | --- | --- | --- |
| `dist/index.html` | **0.21%** | 1,687 | PASS (≥500 words) |
| `dist/pricing/index.html` | **0.12%** | 1,113 | PASS (≥500 words) |
| `dist/iptv-subscription/index.html` | **0.36%** | 554 | PASS (≥500 words) |
| `dist/iptv-usa/index.html` | **0.00%** | 608 | PASS (≥500 words) |
| `dist/devices/index.html` | **0.00%** | 544 | PASS (≥500 words) |
| `dist/faq/index.html` | **0.00%** | 608 | PASS (≥500 words) |
| `dist/channels/index.html` | **0.00%** | 706 | PASS (≥500 words) |
| `dist/tutorial/index.html` | **0.31%** | 642 | PASS (≥500 words) |
| `dist/guides/index.html` | **0.22%** | 958 | PASS (≥500 words) |
| `dist/contact-us/index.html` | **0.00%** | 408 | Concise utility page |
| `dist/terms/index.html` | **0.00%** | 201 | Legal page |
| `dist/privacy/index.html` | **0.00%** | 180 | Legal page |
| `dist/refund/index.html` | **0.00%** | 190 | Legal page |

---

## 3. Technical & Quality Audit Results

- **Broken internal links & missing assets (`dist/` incl. `/_astro/`):** `0`
- **Invalid JSON-LD blocks:** `0`
- **`mailto:` links or `<form>` elements:** `0` (WhatsApp-only contact channel confirmed)
- **Stock AI phrase hits (Section 7D scan):** `0`
- **Preview server `curl` checks (`trailingSlash: 'always'`):** All tested core pages, category hubs, posts, `/robots.txt`, `/llms.txt`, and `/sitemap-index.xml` returned **`HTTP 200`**.
- **AI Crawler rules (`public/robots.txt`):** Explicitly allows `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `CCBot`.
- **Lighthouse audit:** `lighthouse` CLI is not installed in this environment. Run `npx lighthouse https://usaiptvhub.us --view` after go-live (or locally against `npm run preview` with Chrome installed) and adjust any score below 90. Note: consider converting the 4 PNG-named JPEGs in `public/assets/img/` to true WebP/AVIF for even smaller payloads during post-launch optimization.

---

## 4. Section 10 Checklist

- [x] Queue complete; mirrored posts listed, not published (0B, 0C) — see `BLOG-QUEUE.md`
- [x] Gap notes recorded (0D)
- [x] Text overlap limits met (0.00%–0.36% vs <30% core limit)
- [x] Technical rules, including `curl` checks (1) — HTTPS/Search Console/Analytics marked **after go-live**
- [x] Links, structure, breadcrumbs, category hubs, no keyword overlap (2)
- [x] Unique titles, descriptions, single H1s, word counts (3, 6C) — minor short titles on legal/404 pages are intentional utility labels
- [x] Schema validates (5) — `Organization`, `WebSite`+`SearchAction`, `WebPage`, `BreadcrumbList`, `FAQPage` (visible FAQs only), `Service`/`Offer`, `BlogPosting` with `Organization` author & publisher
- [x] Takeaways and homepage AI-citation `<dl>/<dt>/<dd>` section (6, 6E)
- [x] Citations open and support claims (6C) — official `tivimate.com`, `github.com/iptv-org/iptv`, `datatracker.ietf.org/doc/html/rfc8216`, `fcc.gov`, `videolan.org`, `kodi.tv`, `play.google.com`, `en.wikipedia.org`, `consumerreports.org`
- [x] Every post passes 6G and 7D (0 stock AI words, distinct intent per post, real sources)
- [x] Standard/Premium switcher, 5-device limit, exact Section 7C WhatsApp number (`12097559199`) and URL-encoded messages
- [ ] Accessibility, speed, mobile at 375/768/1440px visual & Lighthouse check — **run locally/in Chrome** (`lighthouse` CLI not installed in environment; CSS responsive breakpoints, `focus-visible` outlines, `alt` text, contrast-checked obsidian/cobalt palette are all implemented)
- [x] Launch is core pages plus exactly 20 new posts

---

## 5. Live Deployment Status

- **GitHub Repository:** `https://github.com/Citizen4004/usaiptvhub-us` (`main`)
- **GitHub Pages Default URL:** `https://citizen4004.github.io/usaiptvhub-us/` (`HTTP/2 200`, workflow run `51546131663`)
- **Live Custom Domain:** `https://usaiptvhub.us/` (`HTTP/2 200`, HTTPS enforced, TLS certificate approved through `2027-03-24`)
- **Redirects verified:**
  - `http://usaiptvhub.us/` → `301` → `https://usaiptvhub.us/`
  - `https://www.usaiptvhub.us/` → `301` → `https://usaiptvhub.us/`
- **Live DNS verified:**
  - `usaiptvhub.us` `A` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - `www.usaiptvhub.us` `CNAME` → `citizen4004.github.io.`
- **Live crawl check (`sitemap-0.xml`):** **37/37 URLs returned `HTTP 200`**
- **Live root files:** `/robots.txt` (`200`), `/llms.txt` (`200`), `/sitemap-index.xml` (`200`), `/sitemap-0.xml` (`200`)
- **Internal docs confirmed unpublished:** `/BUILD-REPORT.md` (`404`), `/BLOG-QUEUE.md` (`404`), `/BUILD-PROMPT.md` (`404`)
- **Google Search Console (Step 5):** **Verified** (`https://usaiptvhub.us/`, methods: HTML meta tag + Google Analytics).
  - **Sitemap:** `https://usaiptvhub.us/sitemap-index.xml` submitted — status: **Success** (Submitted & Last read: `Dec 24, 2026`).
  - **Indexing requested (5/10 core pages before daily quota limit):** `/`, `/pricing/`, `/iptv-subscription/`, `/iptv-usa/`, `/channels/`.
  - **Remaining for tomorrow (daily quota reached on `/devices/`):** `/devices/`, `/tutorial/`, `/faq/`, `/about/`, `/contact-us/`, `/guides/`, and the 20 launch posts in `/guides/`.
- **Google Analytics (Step 6):** **Active & firing** — Property `USA IPTV Hub` (ID `571525584`, Stream ID `16618352023`, Measurement ID `G-TEX4HKTQ29`). Live visit confirmed `gtag.js` (`200`), `g/collect` (`204`), and **GA4 Realtime** (`1` active user, `page_view`, `first_visit`, `session_start`).
- **Lighthouse Audit (Step 7):** Outstanding — `lighthouse` CLI is not installed in this environment. Run `npx lighthouse https://usaiptvhub.us --view` or Chrome DevTools Lighthouse on the live URL.
