# Luna Law, PLLC — Website Project

## Project Overview
Static hand-written HTML website for Luna Law, PLLC — a South Florida divorce, family law, and criminal defense firm. No CMS, no build step, no framework. The site is maintained exclusively through AI planner/executor sessions; **this file is the single source of truth for how the site works.** Keep it current: every change plan must end with a documentation update step, and major decisions get a dated entry in ARCHITECTURE.md.

- **Live domain:** https://hlunalaw.com
- **Repo:** System2t/luna-law-website (GitHub)
- **Hosting:** Netlify — every push to `main` auto-deploys in ~30 seconds
- **Netlify staging URL:** https://musical-sawine-1735c5.netlify.app/

## DNS & Email — CRITICAL
DNS is hosted on **AWS Route 53**. The zone also contains **Microsoft 365 email records (MX, SPF/TXT, CNAME autodiscover, DKIM)** for @hlunalaw.com mail.
**NEVER modify, plan, or suggest changes to any DNS record other than the site's A/ALIAS/CNAME web records — and even those only with explicit owner approval. Breaking these records takes down the firm's email.**

## File Inventory
```
├── index.html          Homepage: hero, credentials, services, process, practice-area
│                       tabs, attorney bio + Super Lawyers badge, Meet Luna Law video
│                       section, criminal defense,
│                       testimonials, FAQ accordion (#faq-acc, 6 questions, no schema),
│                       CTA, Instagram live feed (Elfsight), Yelp,
│                       contact info, contact form (Netlify), footer.
│                       Contains LocalBusiness/Attorney JSON-LD.
├── about.html          About page: firm intro, intro video, team photo, team grid (5-up, .team-grid class in styles.css), why choose us,
│                       philosophy, credential badges, KidSide partnership, CTA, footer.
├── faq.html            Full FAQ page: static long-form Q&A (30 questions as <h3> + answer
│                       under category headings; no accordion) + FAQPage JSON-LD schema
│                       (the only FAQ schema on the site).
├── privacy-terms.html  SMS privacy statement and terms of service, and the Accessibility Statement
│                       (h3#accessibility, last subsection of Terms & Conditions; scroll-margin-top:130px).
├── ask-luna/           Ask Luna hub (index.html, served at /ask-luna/) + one HTML file per
│                       article. Pages in this folder use ROOT-RELATIVE paths (/css/, /js/,
│                       /assets/, /about.html). Each article: BlogPosting + BreadcrumbList
│                       JSON-LD, short-answer box, .ig-lite reel facade, CTA, contact block
│                       (section.ins-contact#contact after Key takeaways), author box. Tables in an
│                       article use the .ins-table-wrap (scroll wrapper, role="region", tabindex="0",
│                       aria-label) + table.ins-table pattern; a table always goes inside the wrapper.
│                       Two-column tables add .ins-table--narrow (no 560px minimum, so they fit phones).
│   ask-luna/es/        Spanish-language articles. Pattern: <html lang="es">; article text Spanish; site
│                       chrome (header, drawer, ticker, aside card, contact block, footer) stays English
│                       and carries lang="en"; English terms inside Spanish text use <em lang="en">;
│                       BlogPosting has inLanguage "es"; no hreflang unless a true translation exists;
│                       no index.html in the folder yet.
│                       Unlisted attorney-review drafts also live here (noindex, nofollow, not linked
│                       anywhere); every one is logged in the Ask Luna Review Log section below.
├── thank-you.html      Post-contact thank-you page (not in sitemap). <body data-conversion="contact">:
│                       fires the Google Ads contact-form conversion (see Google Ads row).
├── booking-confirmed.html  Post-booking confirmation page; Calendly redirects here after a
│                       completed booking; fires the Google Ads booking conversion
│                       (<body data-conversion="booking">); noindex, not in sitemap, not in nav.
├── 404.html            Custom 404 (Netlify serves automatically; not in sitemap). Uses ROOT-RELATIVE
│                       paths because Netlify serves it at whatever address was requested.
├── _redirects          Netlify redirects — see Redirects Strategy below.
├── robots.txt          Allows all search + AI crawlers; points to sitemap.
├── sitemap.xml         8 URLs: /, /faq.html, /about.html, /privacy-terms.html, /ask-luna/
│                       + the 3 Ask Luna articles.
├── llms.txt            Plain-text firm summary for AI/LLM discoverability.
├── css/styles.css      ALL shared CSS (nav, footer, sections, colors, typography).
├── js/scripts.js       ALL shared JS: mobile nav drawer, FAQ accordion (index.html),
│                       practice-area tabs (NOTE: the tab panel copy lives in the
│                       `pdata` array in this file, not in HTML), scroll reveal,
│                       live ticker countdown (all pages), click-to-play YouTube facade,
│                       click-to-load Instagram reel facade (Ask Luna pages).
└── assets/
    ├── logo.png                 White "LunaLaw, pllc." logo (nav + footer, all pages)
    ├── hernan-hero.jpg          Hernan hero cutout, index hero desktop (compressed JPEG 85%)
    ├── hernan-hero-mobile.jpg   Hernan hero cutout, index hero mobile variant (~860w, JPEG 85%)
    ├── hernan-portrait.jpeg     Hernan portrait, index attorney-bio section
    ├── hero.jpg                 Hero background photo
    ├── sig.png                  Hernan Luna signature watermark (used on all pages)
    ├── badge-family.png         Florida Bar Family Law Section badge
    ├── badge-criminal.png       Florida Bar Criminal Law Section badge
    ├── kidside-logo-02.svg      KidSide logo (about.html partnership section)
    ├── intro-video-poster.jpg   Intro video poster (1280x720 YouTube thumbnail) for the .yt-lite facade (index + about)
    ├── ask-luna/                Reel cover posters for the .ig-lite facade: reel-<article-slug>.jpg
    │                            (640x1138 JPEG 82, cover frame from the firm's own Instagram reel)
    ├── team.jpg                 Team photo used in og:/twitter: social meta tags
    ├── team-portraits.jpg       Team portrait image shown on about.html (five framed headshots; compressed JPEG 85%)
    └── team/                    Individual headshots (.jpg): hernan-luna, diego-montano,
                                 raul-uribe, ricardo-preciado, rony-vasquez
```

## Design System
**Colors (CSS variables in styles.css):**
- `--void: #07080c` primary dark background · `--deep: #0b0d14` alternating section bg
- `--surface: #10131d` card/panel · `--lift: #161a27` hover
- `--gold: #b89144` primary accent · `--gold-lt: #d4ac62` lighter gold
- `--text: #c9c3b5` body · `--muted: #9a9390` secondary · `--white: #faf8f4` headings

Readable text must be at least 4.5:1 against its background (WCAG 2.1 AA). White text is never below rgba(255,255,255,.5); only aria-hidden decoration may be fainter. Desktop nav links (.nav-links a) are .55.

**Typography:** Display headings `Libre Baskerville` (serif); body/UI `Outfit` (sans); quotes/taglines only `Cormorant Garamond` (italic). Breakpoints: 860px and 600px.

**Side gutters:** `.section` has no side padding above 860px; content gets its gutter from `.section-wrap` (max 1300px, padding clamp(28px,7vw,90px)). Two homepage sections do not use `.section-wrap` — `#criminal-defense` (inline-styled inner div) and `#contact-form` — so each has a dedicated gutter rule at the end of styles.css. Any new section must use `.section-wrap` or it will run to the screen edge on laptops. about.html intro pillars use .intro-pillars (3-up, stacks at ≤860px) — do not rely on sibling-order selectors for inline-styled grids.

## Firm Details
- **Firm:** Luna Law, PLLC · **Phone:** 1-800-868-5862 · **Email:** info@hlunalaw.com
- **Address:** 8950 SW 74th Ct, Suite 2201 PMB A56, Miami, FL 33156
- **Hours:** Mon – Sun: 9am – 5pm · **Languages:** English, Spanish
- **WhatsApp:** 786-541-0899 (used only on Ask Luna CTAs for now)
- **Instagram:** @hlunalaw · **YouTube:** @LunaLawMiami · **Yelp:** https://www.yelp.com/biz/lunalaw-miami

## Team
1. Hernan M. Luna, Esq. — Founding Attorney
2. Diego Montano — Director of Legal Operations
3. Raul Uribe — Senior Litigation Paralegal
4. Ricardo Preciado — Legal Assistant
5. Rony Vasquez — Billing & Intake Specialist

## External Integrations (IDs/URLs — do not change without approval)
| Service | Detail |
|---|---|
| Netlify | Hosts site; GitHub `main` auto-deploy; serves `_redirects` and `404.html` |
| AWS Route 53 | DNS incl. Microsoft 365 email records — see DNS & Email section (NEVER touch) |
| Calendly | Booking: https://calendly.com/hernanlunalaw — primary booking path; contact form re-added 2026-09 as a third option |
| LawPay | Payments: https://secure.lawpay.com/pages/luna/operating |
| Google Analytics 4 | ID `G-KQM1N2SDG9`, gtag snippet in `<head>` of ALL pages |
| GA custom events | `book_consultation_click` (Calendly links), `make_payment_click` (LawPay links), `phone_call_click` (tel: links), `watch_live_click` (YouTube live banner), `contact_form_submit` (contact-form submit; fired from the form submit listener in scripts.js, NOT an inline onsubmit: Netlify's form processing rewrites the <form> tag on deploy and breaks inline handlers on it, so never put an onsubmit or other inline handler on a Netlify form), `youtube_click` (YouTube links + intro video play), `instagram_click` (footer Instagram icon; also reel plays and reel links on Ask Luna pages), `whatsapp_click` (WhatsApp CTA on Ask Luna pages), `booking_confirmed` (fires with the Google Ads booking conversion on booking-confirmed.html, from scripts.js, not an onclick) — its event_label still reads 'WhatsApp Insights CTA' from before the rename; left unchanged so GA reporting stays continuous — inline `onclick="gtag('event', ...)"` handlers |
| Google Ads | Account 512-784-0213, tag AW-18090866519 configured beside GA4 in every page head (gtag.js is loaded once, never twice). Conversions fire from the guarded block at the end of scripts.js, keyed by <body data-conversion>: "contact" on thank-you.html (send_to …/IHypCPvFmcgdENfusrJD, only after a real form submit sets ll_form_sent) and "booking" on booking-confirmed.html (send_to …/VvPuCP7FmcgdENfusrJD, only after a Calendly link click on this site set ll_booking_started). The booking conversion depends on the Calendly event's confirmation setting redirecting to https://hlunalaw.com/booking-confirmed.html with "pass event details" OFF (owner-side, paid Calendly plan). Click IDs (gclid/gbraid/wbraid) are stored 90 days in localStorage (ll_click_ids) and submitted in hidden contact-form fields for the offline retained-client import. Phone-call and offline conversions are configured in Google Ads, not on the site. booking-confirmed.html's two config calls pass page_location without the query string so Calendly invitee details can never reach Google. Disclosed in privacy-terms.html section 10. |
| Google Search Console | Property for hlunalaw.com; monitors indexing/404-deindexing of old spam URLs |
| Super Lawyers | Paid badge embed in index.html (external CSS+JS from superlawyers.com + profile link) — keep intact |
| KidSide | Community partner section on about.html; links to https://kidsidemiami.org/ |
| Elfsight | Instagram Feed widget on index.html, app ID d1e60766-d52d-42a1-954a-1126a149d175 (firm-owned account; trial until leadership adds payment — trial shows an Elfsight badge). Script is injected on scroll by scripts.js, NOT placed in HTML. |
| Netlify Forms | Form name="contact" on the homepage AND in the contact block of every Ask Luna article (identical copies, so Netlify treats them as one form) (fields: name, phone, email, message, sms-consent; honeypot bot-field; action /thank-you.html). Detection must be enabled in Netlify → Site configuration → Forms; notification emails configured there (owner-side). Free tier: 100 submissions/month. |
| Instagram reels | Ask Luna articles embed the paired reel via the .ig-lite click-to-load facade (data-reel-id); the instagram.com/reel/<id>/embed/ iframe is injected on click only. Before the click the facade shows a self-hosted cover image (.ig-lite-poster, assets/ask-luna/) — never hotlink Instagram CDN image URLs (they are signed and expire). Always keep the visible "Open this reel on Instagram" link. |
| YouTube | Channel https://www.youtube.com/@LunaLawMiami; intro video ID h54zNLlksV0 embedded via click-to-play facade (.yt-lite) on index + about; youtube-nocookie.com iframe injected on click only. The Thursday live stream ticker stays on Uno Next Latino — different channel, do not conflate. |

**GA event rule:** every Calendly, LawPay, and tel: link on every page carries its inline `onclick` gtag handler. When editing, moving, or adding any such link, the matching handler MUST be preserved/added.

## Redirects & 404 Strategy
The previous WordPress site on this domain was **hacked** and generated thousands of spam URLs. Strategy (in `_redirects`):
- Legitimate old URLs (blog, about-us, contact, practice-areas, family-law, criminal-defense, the DWI article) 301 to the closest current page.
- /blog and /blog/ 301 to /ask-luna/ (the Ask Luna hub).
- The section was briefly live as "Insights" on 2026-10-11 before being renamed; the old /insights/ hub and article URLs 301 to their /ask-luna/ equivalents. Keep those lines.
- **Intentionally NO catch-all redirect** — every unlisted URL returns the custom 404 so spam URLs die and deindex naturally. Do not add a catch-all.

## SEO / Discoverability Maintenance
- `sitemap.xml`: contains only the 8 indexable pages (4 root pages + the Ask Luna hub and its 3 articles). Adding a page = add a `<url>` entry with `lastmod`. Update `lastmod` on substantive content changes. thank-you.html, booking-confirmed.html, and 404.html stay out.
- `robots.txt`: allows all crawlers including AI bots (deliberate). Leave permissive.
- `llms.txt`: keep firm facts (phone, hours, practice areas, pages) in sync with site content.
- JSON-LD: index.html has LocalBusiness/Attorney schema; faq.html has FAQPage schema — update the FAQ schema whenever FAQ content changes. index.html and about.html carry VideoObject schema for the intro video (h54zNLlksV0, uploaded 2026-09-19, PT39S). If the featured video is ever swapped, update name/description/uploadDate/duration/thumbnailUrl in BOTH pages — never guess uploadDate; read it from the YouTube watch page ('uploadDate' in page source).

## How to Make Common Changes
**Edit page text:** edit the HTML in place. If it's a practice-area tab description, edit the `pdata` array in `js/scripts.js` instead. If firm facts changed (phone/hours/address), also update: footer on all pages (7 root pages + every page in ask-luna/ and ask-luna/es/), JSON-LD in index.html, llms.txt, and privacy-terms.html where referenced.

**Edit a FAQ:** FAQ content lives in two places. (1) faq.html holds the full Q&A as static markup AND the FAQPage JSON-LD in its <head> — edit both so every visible question/answer matches its schema entry exactly (currently 30 and 30). (2) index.html holds a short 6-question accordion (#faq-acc) with no schema — if an edited question also appears there, update its answer so the two pages don't contradict each other. Bump `lastmod` in sitemap.xml for whichever page(s) changed.

**Swap an image:** compress first (JPEG quality 82–85 for photos; PNG only when transparency is required; no spaces in filenames), place in `assets/`, update every referencing page, keep descriptive `alt` text, then delete the old file if truly unused (grep all HTML+CSS first).

**Add an Ask Luna article:** copy an existing ask-luna/*.html → update title, description, canonical, og tags, both JSON-LD blocks (BlogPosting + BreadcrumbList), h1, short answer, body, takeaways, reel data-reel-id/title/link, reel cover poster (save the reel's cover as assets/ask-luna/reel-<slug>.jpg at 640x1138, JPEG 82, and update the .ig-lite-poster img src/alt), Keep reading links → add a card at the TOP of the ask-luna/index.html grid AND an entry at the top of its Blog JSON-LD blogPost array (hub is newest first) → add the URL to sitemap.xml and llms.txt → cross-link from the other articles' Keep reading lists where relevant. Add the contact block after Key takeaways (copy section.ins-contact from an existing article; set its h3 + paragraph to the matching practice-area copy from the homepage, see Contact Form). Reel ID = the code in the instagram.com/reel/<ID>/ URL. Copy must be approved by the firm owner before push. A draft may go live unlisted for attorney review (see Ask Luna Review Log below); it must not be linked or listed until the firm owner approves the copy.

**Add a page:** copy structure of an existing page (about.html is the cleanest template) → link `css/styles.css` + `js/scripts.js` → include the GA gtag head snippet (one gtag.js load + both config lines, G-KQM1N2SDG9 and AW-18090866519) → include the footer with the Kept by Atlas corner globe (the a.kbg link + its inline script) as the last thing inside <footer> (copy it byte-for-byte from an existing page) → add to desktop nav (`.nav-links`) AND mobile drawer on ALL existing pages → add to sitemap.xml → consider llms.txt → commit.

**Add/remove a nav item:** update `.nav-links`, the mobile drawer, and the footer links in all pages (7 root pages: index, about, faq, privacy-terms, thank-you, booking-confirmed, 404 + every page in ask-luna/, which use root-relative hrefs). Calendly/LawPay/tel links get their GA onclick handlers.

## Ask Luna Review Log (unlisted drafts)
Articles can go live UNLISTED for attorney review before they are published. The table below is the record of every one and must always match what is in ask-luna/ (including ask-luna/es/).

**Unlisted draft rules:** built like a normal article, except: `<meta name="robots" content="noindex, nofollow">`; no hub card, no hub Blog JSON-LD entry, no sitemap.xml or llms.txt entry, not in nav/footer, not in any other article's Keep reading list, not linked from any page. If the article has no reel, remove the reel block from the aside (keep the Talk to Luna Law card) and the BlogPosting sameAs. Article text is copied verbatim from the EditorialOS source file. Drafts carry the same contact block as published articles.

**When adding a draft:** add a row here (status Unlisted, review URL, source file, date) in the same commit as the page. Before committing, grep the repo for the slug: it may appear only in its own page and this file.

**When the owner approves a draft for publishing:** set robots to `index, follow`; set article:published_time, datePublished, dateModified and the visible `<time>` to the publish date; add the hub card and the Blog JSON-LD entry at the top of ask-luna/index.html; add to sitemap.xml (with lastmod) and llms.txt; cross-link from the other articles' Keep reading lists where relevant; then change the row's status to Published with the date. If the owner rejects a draft, delete the page and mark the row Withdrawn (no redirect needed; it was never linked).

**When the owner asks what is awaiting review:** list the Unlisted rows with their review URLs.

| ID | Page (review URL) | Source file (EditorialOS - hLunaLaw/Articles/) | Went live unlisted | Status |
|---|---|---|---|---|
| ART-0004 | https://hlunalaw.com/ask-luna/divorce-lawyer-miami.html | Under Review/ART-0004-divorce-lawyer-miami.md | 2026-12-10 | Unlisted, awaiting attorney review |
| ART-0005 | https://hlunalaw.com/ask-luna/family-law-attorney-miami.html | Under Review/ART-0005-family-law-attorney-miami.md | 2026-12-10 | Unlisted, awaiting attorney review |
| ART-0006 | https://hlunalaw.com/ask-luna/uncontested-divorce-florida.html | Under Review/ART-0006-uncontested-divorce-miami.md | 2026-12-10 | Unlisted, awaiting attorney review |
| ART-0007 | https://hlunalaw.com/ask-luna/child-custody-time-sharing-miami.html | Under Review/ART-0007-child-custody-time-sharing-miami.md | 2026-12-10 | Unlisted, awaiting attorney review |
| ART-0008 | https://hlunalaw.com/ask-luna/alimony-paternity-modification-miami.html | Under Review/ART-0008-alimony-paternity-modification-miami.md | 2026-12-10 | Unlisted, awaiting attorney review |
| ART-0009 | https://hlunalaw.com/ask-luna/es/abogado-de-divorcio-miami.html | Under Review/ART-0009-abogado-de-divorcio-miami.md | 2026-12-10 | Unlisted, awaiting attorney review (Spanish) |
| ART-0010 | https://hlunalaw.com/ask-luna/es/abogado-de-familia-miami.html | Under Review/ART-0010-abogado-de-familia-miami.md | 2026-12-11 | Unlisted, awaiting attorney review (Spanish) |

At publish time: ART-0005's sentence about choosing a divorce lawyer (section 'When a lawyer matters most') gets a link to ART-0004 only if ART-0004 is published.

ART-0006's slug is uncontested-divorce-florida by owner decision; the source file's proposed slug (uncontested-divorce-miami) is not used. At publish time: link 'limited-scope arrangement' (section 'Can one lawyer handle it for both of us?') to ART-0004, and add ART-0004 and ART-0005 to its Keep reading list, each only if that article is published.

At publish time for ART-0007: link 'paternity case' (section 'If the parents are not married') to ART-0005, and the uncontested-case mention (section 'Agreeing on a schedule') to ART-0006, each only if that article is published.

At publish time for ART-0008: add a link to ART-0007 in the section 'What establishing paternity does not do' (the source note names anchor text that is not in the section; confirm wording with the author), and add ART-0005 and ART-0007 to its Keep reading list, each only if that article is published.

ART-0009 is the first Spanish article. Before it can be published the attorney must approve the Spanish disclaimer, the Spanish author box, and the Spanish legal terminology (source file note). Open decision for the owner: whether the Talk to Luna Law card, contact block, and form labels on Spanish articles get approved Spanish copy; they are English for now.

ART-0010 uses the same Spanish disclaimer, author box, and terminology as ART-0009; the attorney's approval of those covers both. At publish time: link 'nuestro artículo sobre el abogado de divorcio en Miami' (section 'El idioma en estos casos') to ART-0009 only if ART-0009 is published.

## Nav Items (must match across all pages: 7 root pages + every page in ask-luna/ and ask-luna/es/)
- Home → `index.html` · Services → `index.html#services` · Practice Areas → `index.html#practice`
- About Luna Law → `about.html` · FAQ → `faq.html`
- Ask Luna → `ask-luna/` (root-relative `/ask-luna/` on pages inside ask-luna/)
- Schedule a Consultation → Calendly (new tab, GA event)
- Make Payment → LawPay (new tab, gold text, GA event)
- Book Consultation (CTA button) → Calendly (new tab, GA event)

Footer legal links (all pages): Privacy Policy, Disclaimer, and Terms & Conditions all point to privacy-terms.html (root-relative `/privacy-terms.html` on ask-luna/ and ask-luna/es/ pages and 404.html). The Disclaimer link is never `#`.

Laptop tier (861–1536px): compact sizing via the NAV: NO-WRAP + COMPACT LAPTOP TIER block at the end of styles.css; links never wrap. Between 861–1200px the 'Schedule a Consultation' text link is hidden because the Book Consultation CTA goes to the same Calendly page (its `<li>` carries `class="nav-schedule"` on all pages for this — keep it). Between 861–1000px the link gap is 8px and letter-spacing .04em so 7 links + CTA fit at 861px. Above 1536px the full-size nav applies. Any new nav item must be tested at 1280 and 1366px.

## Live Ticker Banner
A fixed gold "breaking news" ticker sits directly below the nav on all pages (7 root pages: index, about, faq, privacy-terms, thank-you, booking-confirmed, 404 + every page in ask-luna/ and ask-luna/es/), scrolling right-to-left continuously. It links to https://www.youtube.com/@UnoNextLatino (new tab, GA event `watch_live_click`) and shows a live countdown to the next Thursday 12:00 PM America/New_York (EST/EDT handled automatically). During Thursday 12:00–12:59 PM ET it switches to a red LIVE NOW state. Styles live in the `LIVE TICKER BANNER` block at the end of `css/styles.css`; countdown/live-state logic lives in the `Live ticker countdown` block at the end of `js/scripts.js`. **Editing rule:** any new page must include the ticker markup (right after `</header>`, before `<main>`) — the site-wide `body{padding-top:102px}` (98px at ≤600px) reserves space for the fixed nav (68px) + ticker (34px / 30px mobile) and depends on every page having it.

## Contact Form
Netlify handles submissions with no backend. Keep `data-netlify="true"`, `netlify-honeypot="bot-field"`, the hidden `form-name` input, and `name="contact"` — removing any breaks capture. The SMS consent checkbox exists because privacy-terms.html carries the SMS Privacy Statement; keep them in sync. Spam: honeypot + Netlify's built-in filtering; if spam rises, add `data-netlify-recaptcha="true"` + `<div data-netlify-recaptcha="true"></div>`. Layout quirk: the `#contact-form` section has no `.section-wrap` (`.contact-form-grid` and `#message-form` sit directly in it), so its side gutter above 860px comes from an `#contact-form` padding rule in the CONTACT MESSAGE FORM block of styles.css that mirrors `.section-wrap`'s `clamp(28px,7vw,90px)`. Google Ads click IDs: the three hidden inputs `gclid`, `gbraid`, `wbraid` (right after the form-name input) must stay in the static form markup so Netlify registers the fields; scripts.js fills them from localStorage.

**Ask Luna article contact block:** every article (published or unlisted) has section.ins-contact#contact right after .ins-takeaways: "Get In Touch" label, h2 "Schedule a Confidential Consultation", an h3 + paragraph service description, the tel link, the Calendly "Schedule a Consultation" button, and the contact form. The form is a byte-for-byte copy of the homepage form except the SMS link is root-relative (/privacy-terms.html). If the homepage form's fields or attributes ever change, change every article copy in the same commit (Netlify merges same-name forms; mismatched fields lose data). Service copy is reused verbatim from the homepage, never written fresh: divorce topics use the "Divorce & Legal Separation" pdata text (scripts.js), custody/time-sharing topics use "Child Custody & Parenting Plans" (pdata), and general family-court topics use the services intro (index.html .svc-intro) under the title "Divorce & Family Law Services". Styles: the article contact block rules in the ASK LUNA block of styles.css (two columns above 1000px, stacked below).

## Rules for AI Edits
- NEVER push without approval. After committing, STOP, print the End-of-Task Report, and wait. Only run `git push origin main` after the owner replies with approval (e.g. "push", "deploy", "go live"). Pushing deploys the live site.
- End every task with the End-of-Task Report (see section below).
- NEVER use emojis anywhere on the site.
- NEVER use heavy/impact/blocky fonts — headings are Libre Baskerville only.
- NEVER add placeholder content — all copy must be real and approved.
- Use the CSS color variables; no hardcoded hex outside styles.css.
- Images live in `assets/`; never base64-embed.
- Preserve all GA `onclick` gtag handlers when touching links (see GA event rule).
- Never remove the Super Lawyers embed assets or alter its script/CSS URLs.
- Never add a catch-all redirect to `_redirects`.
- Every page has exactly one <h1>.
- 404.html uses root-relative paths because it is served at arbitrary addresses.
- Ticker spans carry static fallback text and each head has the .reveal noscript rule (`<noscript><style>.reveal{opacity:1;transform:none}</style></noscript>` right after the stylesheet link); keep both on new pages.
- No superlative or comparative claims about the firm's quality or experience in site copy (Florida Bar advertising rules).
- Accessibility baseline: 4.5:1 text contrast; closed mobile drawer is visibility:hidden; moving content pauses on hover and focus; animations are disabled under prefers-reduced-motion (ACCESSIBILITY block at the end of styles.css). Keep all of these when adding sections.
- Never attach a Google Ads conversion to a click handler (book_consultation_click etc. are clicks, not completions). Conversions fire only from the guarded scripts.js block on thank-you.html and booking-confirmed.html. Keep the data-conversion attributes on those two <body> tags.
- Always test mobile responsiveness — breakpoints at 860px and 600px.
- Every change plan ends with updating this file (and ARCHITECTURE.md for decisions).
- All images below the fold get loading="lazy" decoding="async" and explicit width/height attributes; the index hero image keeps fetchpriority="high" and its preload links. Google Fonts loads via the non-blocking media="print" onload pattern — preserve it when editing <head>.
- Third-party widget scripts (Elfsight) load on scroll via scripts.js — never add their <script> tags directly to the HTML.
- Video embeds use the .yt-lite click-to-play facade (data-video-id) — never place a raw YouTube <iframe> in HTML.
- Instagram reel embeds use the .ig-lite facade (data-reel-id) — never place a raw Instagram iframe or embed.js script in HTML.
- Pages inside subfolders (ask-luna/, ask-luna/es/) use root-relative paths and must be tested over HTTP, not file://.
- Every page carries the Kept by Atlas corner globe: the `<a class="kbg">` link followed by its small inline `<script>` (the script finds the link as its previous sibling, so the two must stay together and inline; this is the one approved exception to the no-inline-scripts rule), as the LAST thing inside the full-width `<footer>`. Its CSS is the KEPT BY ATLAS CORNER GLOBE block at the end of styles.css. All of it is a third-party block copied byte for byte from atlaskept.com/kept-by-atlas-globe/: never restyle, rename, resize, move, or rewrite its markup, SVG path, script, or CSS. It occupies a ~56px square in the footer's bottom-left corner; `.footer` needs position:relative and keeps padding-bottom:72px (rule just above the globe block) so no footer text runs into that square. Never put anything else in that corner. Any new page must include it. One credit only.

## End-of-Task Report (required)
Every executor task ends with a local commit (no push), then this report, then WAITING for the owner's go-ahead:

1. **What was changed** — plain-language list of every change, file by file.
2. **Why it was changed** — the reason for each change, in terms the firm owner understands.
3. **What to test after it's live** — specific pages/elements on https://hlunalaw.com to check once deployed (which URLs to open, what should look/behave correctly, on desktop and mobile).

Then say: "Reply 'push' to deploy." When the owner approves, run `git push origin main` and confirm the deploy (~30 seconds to go live).

## Future CMS Direction
Leadership eventually wants a lite CMS: non-technical firm leadership logging in to edit designated content and file change tickets to the site manager. Approach is **under evaluation** (see ARCHITECTURE.md open decisions). Until then, keep this content/structure split clean so the editable content stays extractable:

**Leadership-editable-someday (content):** FAQ questions/answers (faq.html markup + its FAQPage JSON-LD, and the index.html #faq-acc accordion), team member names/titles/bios (about.html), business hours and phone (footer on all pages + JSON-LD + llms.txt), testimonials (index.html), announcement-style copy, practice-area tab text (`pdata` in scripts.js — a candidate to move back into data if a CMS lands), Ask Luna article copy (ask-luna/*.html body text, short answer, takeaways) and the hub cards.

**Structural (AI/site-manager only):** page layout and sections, nav, styles.css, scripts.js behaviors, GA snippets and event handlers, _redirects, robots/sitemap/llms.txt plumbing, JSON-LD structure, integration embeds (Super Lawyers, Calendly/LawPay URLs), DNS.

When making changes, avoid entangling the editable content above with structural markup more than it already is.

## Deployment
AI sessions commit to `main` locally, print the End-of-Task Report, and hold. On the owner's approval they run `git push origin main` → Netlify auto-deploys (~30s) → owner verifies on https://hlunalaw.com using the report's test checklist. DNS already points to Netlify; the old staging URL still works but is not shared publicly.
