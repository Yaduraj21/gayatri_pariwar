<div align="center">

# पाँच कुण्डीय गायत्री महायज्ञ

**Panch Kundiya Gayatri Mahayajna — Digital Invitation**

A cinematic, mobile-first, single-page invitation website built for a day-long devotional gathering in Sarkanda, Bilaspur (Chhattisgarh, India) — designed to be shared on WhatsApp.

[![Live site](https://img.shields.io/badge/Live-gayatripariwar--sigma.vercel.app-b5651d?style=flat-square&logo=vercel&logoColor=white)](https://gayatripariwar-sigma.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?style=flat-square)](https://gsap.com)
[![Motion](https://img.shields.io/badge/Motion-15-111111?style=flat-square)](https://motion.dev)

<img src="public/og-image.jpg" alt="Invitation preview — Panch Kundiya Gayatri Mahayajna, 27 December 2026" width="760" />

**Live:** [gayatripariwar-sigma.vercel.app](https://gayatripariwar-sigma.vercel.app/) · **Repository:** [Yaduraj21/gayatri_pariwar](https://github.com/Yaduraj21/gayatri_pariwar)

</div>

---

## Project Summary

A production-ready digital invitation for the **Panch Kundiya Gayatri Mahayajna**, a one-day devotional congregation held on the occasion of the centenary year of Vandaniya Mata Bhagwati Devi Ji.

The guest experience is built around a short cinematic journey: a closed temple doorway opens with a ceremonial bell, flower petals and golden light, leading into the invitation, the Gayatri Mantra, a live countdown, the full day's programme, an interactive diya, venue details with maps and calendar actions, the organising committee, sharing tools and a closing blessing. Everything is delivered as a fast static site with no backend, no database and no tracking.

**Status:** Deployed and verified in production on Vercel (December 2026). The WhatsApp link preview card has been confirmed working with the live domain.

**Delivered for:** Shakti Vihar Chaube Colony Kalyan Samiti, Sarkanda (with all colony residents).

| Item | Detail |
| --- | --- |
| **Event** | पाँच कुण्डीय गायत्री महायज्ञ (Panch Kundiya Gayatri Mahayajna) |
| **Occasion** | Centenary year of Vandaniya Mata Bhagwati Devi Ji |
| **Date** | Sunday, 27 December 2026 |
| **Time** | 9:00 AM – 7:30 PM IST (UTC+05:30) |
| **Venue** | Shaheed Avinash Sharma Udyan, Shakti Vihar, Chaube Colony, Sarkanda, Bilaspur, Chhattisgarh |
| **Organisers** | Shakti Vihar Chaube Colony Kalyan Samiti, Sarkanda — with all colony residents |
| **Guest language** | Hindi (Devanagari) · English code and documentation |
| **Architecture** | Fully static single-page site — no backend, no tracking |
| **Hosting** | Vercel, auto-deploying from `main` |

All guest-facing text lives in a single configuration file ([`src/data/event.js`](src/data/event.js)) and is intentionally in Hindi. This README and the code comments are in English for maintainers.

---

## Live Deployment

### Production setup

| Setting | Value |
| --- | --- |
| **Production URL** | https://gayatripariwar-sigma.vercel.app/ |
| **Host** | Vercel (project `gayatri_pariwar`, imported from GitHub) |
| **Repository / branch** | `Yaduraj21/gayatri_pariwar` · `main` |
| **Framework preset** | Vite (build `npm run build`, output `dist`) |
| **Environment variables** | `VITE_SITE_URL=https://gayatripariwar-sigma.vercel.app`, `VITE_BASE=/` — set for Production in the Vercel dashboard |
| **Deployment flow** | Every push to `main` triggers a new production build automatically |

`.env` is git-ignored and is **not** uploaded to Vercel. In production, the two `VITE_*` values come from the Vercel project's *Settings → Environment Variables*. The committed [`.env.example`](.env.example) documents what is needed for local development.

### Verified in production

- `og:url`, `og:image` and `og:image:secure_url` in the deployed HTML resolve to `https://gayatripariwar-sigma.vercel.app/` and `/og-image.jpg`.
- Posting the live link in WhatsApp renders the full preview card: invitation artwork (1200×630), title **"॥ सादर आमंत्रण ॥ पाँच कुण्डीय गायत्री महायज्ञ"**, the date/time/venue description and the live domain.
- The share message uses the live page URL, so links shared from the site always open the deployed invitation.

### How a deployment works

```text
git push origin main
        │
        ▼
Vercel detects the push and runs:  npm install  →  npm run build
        │                                  │
        │                                  ├─ reads VITE_SITE_URL / VITE_BASE from Vercel env vars
        │                                  └─ bakes them into dist/index.html
        │                                     (canonical + og:url + og:image + twitter:image)
        ▼
Vercel serves dist/ from its global CDN  →  https://gayatripariwar-sigma.vercel.app/
```

Why the env vars matter even though `.env` is never uploaded: Vite replaces `%VITE_SITE_URL%` in `index.html` **at build time**, so the real domain ends up written into the generated `dist/index.html`. Vercel reads the values from its own dashboard when it builds the project.

- **Changing an environment variable** does not affect already-built deployments — go to **Deployments → latest → ⋯ → Redeploy** after editing variables.
- **Changing content** only requires committing the edit and pushing to `main`.
- **Changing the invitation artwork** (`og-image.jpg`, title, description) may keep showing the old WhatsApp card for a while because previews are cached per URL. Paste the link into [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) and click **Scrape Again** to refresh it.

---

## Highlights

1. **Opening Gate** — a closed traditional temple doorway with the jyoti emblem, marigold garlands and lit diyas. Pressing **"आमंत्रण खोलें"** (Open invitation) rings a ceremonial bell, opens the doors, releases golden light and flower petals, and reveals the invitation. A skip option ("सीधे आमंत्रण देखें") is always available.
2. **Hero** — event title, centenary occasion, date / time / venue, Share and Add-to-Calendar buttons, rotating mandalas and parallax depth.
3. **Gayatri Mantra** — the four lines revealed one by one, with a rotating mandala and reverent portrait frames for **Maa Gayatri**, **Pandit Shriram Sharma Acharya** and **Vandaniya Mata Bhagwati Devi Sharma** (real photographs, or dignified symbol art as fallback).
4. **Invitation Letter** — a stately digital version of the printed invitation with the full text, date, time, venue and a live **havan kund** (flames, embers, sparks, smoke).
5. **Countdown** — live days / hours / minutes / seconds in gilded frames. During the event it switches to *"पावन आयोजन जारी है"* (the yajna is in progress) with the current and next programme; after 7:30 PM IST it shows a thank-you message.
6. **Programme Schedule** — a golden timeline with scroll reveals; the session in progress is highlighted as *"अभी जारी"*.
7. **Diya Experience** — tap the diya to light the wick: halo, petals, a ceremonial chime and a blessing message.
8. **Venue** — an illustrated ceremonial gateway, the full address, a Google Maps search link (no invented coordinates), a Google Calendar link and an `.ics` download.
9. **Organisers** — four organiser cards with circular, gold-ringed portraits (2×2 on mobile and tablet, four in one row on desktop), followed by *"एवं / समस्त कॉलोनीवासी"* and the committee line. If a portrait is missing, a lotus / kalash emblem is shown instead.
10. **Share** — a pre-filled WhatsApp message with the live URL, plus copy-link with a toast confirmation.
11. **Closing** — rows of lit diyas, lotuses, *"जय माँ गायत्री"*, *"सादर धन्यवाद"* and an option to replay the opening gate.
12. **Ambient Sound (optional)** — no autoplay. Only after a user gesture: a synthesized tanpura, flute-style melody and temple bells generated with the Web Audio API, or your own royalty-free track. A floating music toggle is available at all times.

Also included: a full-screen **"सूची"** navigation sheet with large touch targets, back-to-top button, keyboard skip link, `prefers-reduced-motion` support, a `<noscript>` fallback with the core event details, and Open Graph / Twitter cards.

---

## Tech Stack

| Layer | Choice |
| --- | --- |
| UI | React 19 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), custom theme tokens in `src/index.css` |
| Animation | GSAP 3 + ScrollTrigger, Motion (React) |
| Icons | Lucide React |
| Fonts | Noto Serif Devanagari, Noto Sans Devanagari, Tiro Devanagari Hindi — self-hosted via `@fontsource` |
| Audio | Web Audio API (synthesized in `src/lib/audio.js`) |
| Hosting | Vercel (static build; deployable to any static host) |

No runtime backend, database, analytics or third-party scripts are used.

---

## Quick Start

**Requirements:** Node.js `^20.19.0` or `>=22.12.0` (required by Vite 8; developed and tested on Node 24).

```bash
# 1. Install dependencies
npm install

# 2. Create your local environment file
cp .env.example .env        # Windows PowerShell: Copy-Item .env.example .env

# 3. Start the dev server
npm run dev                 # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts Vite with `--host`, so phones on the same Wi-Fi can open `http://<PC-IP>:5173` |
| `npm run build` | Produces the production bundle in `dist/` |
| `npm run preview` | Serves `dist/` locally (`vite preview --host`) |

For local development the values in `.env` are only used for the canonical and social-preview tags; the site and share button work as soon as `npm run dev` starts.

---

## Configuration

### 1. Environment variables

| Variable | Local (`.env`) | Production (Vercel dashboard) | Notes |
| --- | --- | --- | --- |
| `VITE_SITE_URL` | `http://localhost:5173` | `https://gayatripariwar-sigma.vercel.app` | No trailing slash. Used for canonical + WhatsApp/Open Graph/Twitter preview tags only. |
| `VITE_BASE` | `/` | `/` | Use `/<repository-name>/` only for sub-path hosting such as GitHub Pages project sites. |

- `.env` is git-ignored; [`.env.example`](.env.example) is committed as the template.
- The **share link** is always built from the live page URL (`window.location`), not from `VITE_SITE_URL` — so shared links always open the right site even if the variable is missing.
- Images and audio paths are prefixed with the base path automatically via `src/lib/url.js` (`withBase`).

### 2. All content in one file — `src/data/event.js`

Titles, occasion, date and time (ISO with `+05:30`), venue, the three invitation paragraphs, the mantra, countdown messages, the programme items (each with its own time window), diya blessing, organisers, share message, closing lines, audio settings, UI labels and navigation are all defined here. To change any wording or detail, edit only this file.

> **Note:** Each schedule item has `startMin` / `endMin` (minutes from midnight IST). Update them whenever you add, remove or retime an item. Items with `endMin: null` (e.g. prasad distribution, closing) never show as "in progress".

> **Note:** Because the guest-facing strings are Hindi, keep the existing punctuation (danda `।`, double danda `॥`, matras) intact when editing.

### 3. Photographs and emblem

All images live in `public/images/` and are displayed **as-is** — no filters, AI restyling or distortion. See [`public/images/README.md`](public/images/README.md) (in Hindi) for details.

| Purpose | File |
| --- | --- |
| Maa Gayatri | `public/images/ma-gayatri.jpg` |
| Pandit Shriram Sharma Acharya | `public/images/shriram-sharma-acharya.jpg` |
| Vandaniya Mata Bhagwati Devi Sharma | `public/images/mata-bhagwati-devi.jpg` |
| Jyoti emblem (site logo) | `public/images/gayatri-pariwar-jyoti.jpg` |
| Dr. Annapurna Yadav (organiser) | `public/images/annapoorna.jpeg` |
| Smt. Shakuntala Sahu (organiser) | `public/images/shakuntala.jpeg` |
| Smt. Lata Yadav (organiser) | `public/images/lata.jpeg` |
| Dr. Shankar Yadav (organiser) | `public/images/jai_shankar.jpeg` |

- **Portraits:** replace the file using the same name, or change the path in `src/data/event.js` → `mantra.figures`. If a file is missing or fails to load, a dignified symbol illustration (Om / lotus / lamp) is shown instead. Look for `📷 PHOTO TO REPLACE` markers in `src/data/event.js`, `src/components/art/PortraitFrame.jsx` and `public/images/README.md`.
- **Organiser portraits:** shown inside the circular gold-ringed frames in the Organisers section. Each organiser entry in `src/data/event.js` → `organizers.list` carries an `image` path plus optional framing controls: `imagePosition` (`object-position`, e.g. `'50% 8%'`) and `imageScale` (slightly zooms a circular photo so its white corners stay hidden). Set `image: ''` — or let the file fail to load — to fall back to the lotus / kalash emblem. Framing is handled in `OrganizerPortrait` (`src/components/sections/OrganizersSection.jsx`).
- **Jyoti emblem:** shown inside the gold-ringed circular badge in the top bar, opening gate, hero, mantra, invitation, venue, closing and the countdown's ended state. Set the path in `src/data/event.js` → `brand.emblemImage`; set it to an empty string (or let the image fail) to fall back to the ॐ glyph. Focus and framing are controlled by `.om-emblem-photo` in `src/index.css`.

### 4. Audio

- **Default:** no external audio files. A gentle tanpura, flute-style melody, distant bells and an opening temple bell are synthesized in the browser with the Web Audio API.
- **Your own track:** add a royalty-free / licensed file at `public/audio/bgm.mp3` and set `audio.bgmUrl: '/audio/bgm.mp3'` in `src/data/event.js` (`audio.volume` controls the level). If the file is unavailable, the app falls back to the synthesised sound automatically. See [`public/audio/README.md`](public/audio/README.md).
- The user's sound preference is remembered in `localStorage` (`gp-audio-enabled`). The opening gate also offers a "मंगल ध्वनि: चालू/बंद" toggle.
- **Do not** use copyrighted commercial songs or recordings.

### 5. Social preview assets

| File | Size | Purpose |
| --- | --- | --- |
| `public/og-image.jpg` | 1200×630, ~130 KB | WhatsApp / Facebook / Twitter preview (currently live) |
| `public/apple-touch-icon.png` | 180×180 | iOS home screen icon |
| `public/favicon.svg` | vector | Browser tab icon |
| `public/robots.txt` | — | Crawler policy |

To change the preview image, replace `public/og-image.jpg` with a file of the same name and size (1200×630, JPG/PNG, under 300 KB) and redeploy. The favicon and preview image are static files separate from the in-page emblem (`brand.emblemImage`).

---

## Deployment

### Vercel (current production setup)

Already configured — normally nothing to do beyond pushing to `main`.

1. Repository imported from GitHub; framework preset **Vite**; build command `npm run build`; output directory `dist`.
2. Environment variables set for **Production**: `VITE_SITE_URL=https://gayatripariwar-sigma.vercel.app` and `VITE_BASE=/`.
3. Each push to `main` creates a new production deployment; after changing an environment variable, use **Deployments → latest → ⋯ → Redeploy**.

If you ever need to set the project up again from scratch: import the repository, keep the Vite defaults, add the two environment variables above (Production), deploy, then copy the assigned production domain into `VITE_SITE_URL` and redeploy.

### Netlify (alternative)

1. Build command `npm run build`, publish directory `dist`.
2. Add `VITE_SITE_URL` (the Netlify URL or custom domain) and `VITE_BASE=/` under **Environment variables**, then deploy.

### GitHub Pages (alternative)

1. Set in `.env` (or build-time variables):

   ```env
   VITE_SITE_URL=https://yaduraj21.github.io/gayatri_pariwar
   VITE_BASE=/gayatri_pariwar/
   ```

2. Build and publish the contents of `dist/` to the `gh-pages` branch (for example with `npx gh-pages -d dist` after installing `gh-pages`), then enable Pages for that branch in repository settings.

### Any static host

Upload everything inside `dist/` to Cloudflare Pages, Firebase Hosting, S3 + CDN, cPanel, etc. For a custom domain or root hosting keep `VITE_BASE=/`. Because this is a single-page site with in-page anchors only, no SPA rewrite rules are required.

### Changing the domain

1. Attach the new domain in Vercel (**Settings → Domains**).
2. Update `VITE_SITE_URL` in the Vercel environment variables to the new domain (no trailing slash).
3. Redeploy, confirm `og:image` in the page source shows the new domain, then refresh the preview cache with Facebook Sharing Debugger if needed.

---

## Maintenance & Handover

| Task | Where to change | Then |
| --- | --- | --- |
| Edit event text, date, venue, schedule, organisers, closing lines | `src/data/event.js` | Commit and push to `main` |
| Replace a portrait, organiser photo or the logo image | `public/images/` (same filename) or `image` / `brand.emblemImage` / `mantra.figures` in `src/data/event.js` | Commit and push |
| Add background music | `public/audio/bgm.mp3` + `audio.bgmUrl` | Commit and push |
| Change the WhatsApp preview image | `public/og-image.jpg` (1200×630) | Push, then refresh the preview cache |
| Change the production domain | Vercel env `VITE_SITE_URL` + Domains | Redeploy |
| Change hosting / base path | `VITE_BASE` + host settings | Rebuild and redeploy |

> Local `.env` changes affect only local builds; production values must be updated in the Vercel dashboard (or the alternative host's settings).

---

## Post-Deploy Checklist

Use this whenever the site is redeployed to a new domain or after significant content changes:

- [ ] `.env` / host variables contain the real `VITE_SITE_URL` and correct `VITE_BASE`, and the site was rebuilt and redeployed.
- [ ] Viewing the page source shows `og:image` pointing at the live domain (`https://<domain>/og-image.jpg`).
- [ ] The link was sent on WhatsApp and the preview card (title, description, image) appeared — use [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) to refresh cached previews if needed.
- [ ] On a phone: "आमंत्रण खोलें", diya tap, "सूची", "आमंत्रण साझा करें", "लिंक कॉपी करें", Google Maps and Google Calendar buttons all work.
- [ ] If needed, the portraits in `public/images/` were replaced (see `📷 PHOTO TO REPLACE`) and the emblem image is set via `brand.emblemImage`.
- [ ] Schedule items, date/time and organisers in `src/data/event.js` were double-checked.

---

## Project Structure

```text
├─ index.html                  # lang="hi", SEO + Open Graph/Twitter meta, <noscript> fallback
├─ .env.example                # Template for VITE_SITE_URL and VITE_BASE
├─ vite.config.js              # React + Tailwind plugins, base path, vendor chunking
├─ public/
│  ├─ favicon.svg, apple-touch-icon.png, og-image.jpg, robots.txt
│  ├─ images/                  # Portraits, organiser photos, jyoti emblem, and images/README.md
│  └─ audio/                   # Optional bgm.mp3 location, and audio/README.md
└─ src/
   ├─ main.jsx                 # Font imports + React root
   ├─ App.jsx                  # Gate state, section order, inert/scroll lock management
   ├─ index.css                # Tailwind v4 theme tokens, components, keyframes, reduced-motion
   ├─ data/event.js            # Single source of truth for all event content
   ├─ audio/AudioProvider.jsx  # Audio context provider (starts only after user gesture)
   ├─ hooks/                   # useCountdown, usePrefersReducedMotion
   ├─ lib/                     # audio, calendar, share, time, gsap, mandala, garland, patterns, url
   └─ components/
      ├─ OpeningGate.jsx, AmbientCanvas.jsx
      ├─ art/                  # Diya, HavanKund, Ornaments, PortraitFrame, VenueScene, Emblems, ScheduleIcons
      ├─ layout/               # TopBar, MenuSheet, MusicToggle, BackToTop
      ├─ sections/             # Hero, Mantra, Invitation, Countdown, Schedule, Diya, Venue, Organizers, Share, Closing
      └─ ui/                   # Reveal (GSAP ScrollTrigger), SectionHeading
```

---

## Design & Engineering Notes

- **Palette:** deep maroon (`#220509`–`#9a3342`), saffron (`#fb9f3e`–`#d4650f`), antique gold (`#fbf0d5`–`#8a5d20`), ivory/cream, vermilion — all defined as Tailwind v4 `@theme` tokens in `src/index.css`.
- **Typography:** Noto Serif Devanagari for headings, Tiro Devanagari Hindi for the mantra and invitation prose, Noto Sans Devanagari for UI. All self-hosted through `@fontsource`, so there are no runtime Google Fonts requests.
- **Mandalas and garlands:** lightweight SVG data-URI backgrounds (`src/lib/mandala.js`, `src/lib/garland.js`); rotation is pure CSS.
- **Petals and particles:** a single fixed canvas (`AmbientCanvas.jsx`) with pre-rendered sprites, capped device pixel ratio, roughly 30 fps, paused when the tab is hidden. Triggered through the `gp:petals` window event (`{ mode: 'rain' | 'fountain', count, x, y }`) and disabled entirely under reduced motion.
- **Content always accessible:** no text is hidden with CSS `opacity: 0` by default; reveal states are applied only by GSAP, so content stays visible even if animations or JavaScript fail. Without JavaScript, the `<noscript>` block shows the essential event information.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, the gate opens instantly, animations/rotation/petals are disabled, flames remain steady and visible, and the timeline is fully shown.
- **Time handling:** all calculations use epoch milliseconds anchored to IST (UTC+05:30), independent of the visitor's device timezone. The event runs from `2026-12-27T09:00:00+05:30` to `2026-12-27T19:30:00+05:30`.
- **Devanagari rendering:** gradient-clipped headings add `padding-block: 0.3em; margin-block: -0.3em` so matras are never clipped, and countdown digits use a same-direction slot roll so adjacent digits never overlap mid-transition.
- **Stacking order:** ambient canvas 86 (visual only) → top bar 80 → back-to-top 81 → music toggle 82 → opening gate 85 → menu sheet 100 → toast 110 → skip link 120.
- **Accessibility:** semantic landmarks and headings, skip link, main content marked `inert` until the gate opens, Escape closes the menu/gate, visible focus rings, Hindi `aria-label`s on icon buttons, `aria-live` announcements, and touch targets of at least 44 px.
- **Privacy & security:** no backend, no analytics or tracking; all external links use `rel="noopener noreferrer"`.

---

## Quality Assurance

**Production (live domain)**

- Open Graph and Twitter tags in the deployed HTML resolve to the real production domain (`og:url`, `og:image`, `og:image:secure_url`, `twitter:image`).
- WhatsApp preview card verified end-to-end: image, title, description, domain and link all render correctly.

**Pre-release verification** — production build tested with headless Chrome (Playwright) at 360×800, 390×844 and 1440×900 (plus tablet/desktop checks for the organisers grid):

- Opening gate scene, mid-open moment, hero, all ten sections, menu sheet and closing.
- No horizontal scroll at any tested width (`scrollWidth === innerWidth`) and no console errors.
- Diya tap (flame + message), menu navigation, copy-link (clipboard + toast), and WhatsApp / Google Maps / Google Calendar link checks, including the `.ics` download.
- Countdown in all states — before the event (20 Dec), live (11:30 AM and 4:45 PM) and ended (7:31 PM) — with the correct 0 / 1 / 0 active schedule items and the right ended message.
- `prefers-reduced-motion`: instant entry, steady flames, no petals.
- Re-opening the gate from the closing section re-locks the page and returns to the top.
- Jyoti emblem photo loads in every badge with the ॐ glyph available as fallback.
- Organiser portraits load in their circular gold frames (2×2 on mobile/tablet, four across on desktop), with the lotus / kalash emblem available as fallback.

---

## Credits & License

- **Code:** prepared for the organising committee's use and freely editable for this event; please retain the credits below.
- **Fonts:** Noto Serif Devanagari, Noto Sans Devanagari and Tiro Devanagari Hindi — SIL Open Font License 1.1 (via `@fontsource`).
- **Libraries:** Lucide (ISC), GSAP incl. ScrollTrigger, Motion (MIT), React (MIT), Vite (MIT), Tailwind CSS (MIT).
- **Audio:** all sounds are synthesized in the browser with the Web Audio API; no third-party recordings are included.
- **Photographs:** provided by the organising committee for this invitation. Please ensure you hold the rights to any replacement images you add.

<div align="center">

**॥ जय माँ गायत्री ॥**

</div>
