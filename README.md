# Nakarjun & Co.

This repository contains the website and its curated business content. The raw scrape is maintained separately. Next.js renders 15 pages each in English and Tamil, plus a server-side mail handler. No external font, model or image service is needed at runtime.

## Run the project

Use a current Node.js installation with npm. The local build was tested with Node 25.1.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3124
```

For a local production preview, run the following commands from this directory.

```sh
npm run check
npm run build
npm run start -- --hostname 127.0.0.1 --port 3125
```

For the browser checks, use a second terminal while the server is running.

```sh
PREVIEW_URL=http://127.0.0.1:3125 npm run test:browser
PREVIEW_URL=http://127.0.0.1:3125 node scripts/intro.cjs
```

The checks use Chrome on macOS by default. Set CHROME_PATH to override its location. Use the default draft-only configuration for the test. The test never sends mail. It exercises both languages, local navigation, the 3D layer selector, comparison slider, service recommendations, checklist, gallery, enquiry draft, FAQ counts and layout widths from 320 to 1440 pixels.

## Cloudflare demo

The public demo is hosted at [nagarjun.querix.co](https://nagarjun.querix.co/) on the dedicated `nagarjun-demo` Worker. The normal Next.js server build remains separate. Use Node.js and npm, run `npm ci` and sign in to the account that manages the demo hostname with `npx wrangler login` when needed.

```sh
npm run build:demo
npx wrangler deploy --config wrangler.demo.jsonc --dry-run
npm run deploy:demo
```

The demo build runs in an isolated staging directory, checks the English and Tamil routes and publishes only the generated assets in `.demo/out`. It omits the mail API and production sitemap, keeps enquiries in draft mode, and supplies a noindex directive in the HTML and HTTP headers. Crawlers can read that directive. Anyone with the link can view the site. A Git push alone does not deploy.

Run the browser tests against the deployed demo with `PREVIEW_URL=https://nagarjun.querix.co npm run test:browser`. The interaction test uses an unsent sample draft. The production launch configuration is described below.

## Opening sequence

The first visit to the English or Tamil homepage plays the intro once per tab session. A tap, click or key press skips it. The intro stays off for reduced motion, direct section links and browsers without available session storage. Use `/?intro=replay` to see it again. The release timer keeps the page accessible if the animation bundle fails to load. The header, footer and intro use the original 1600 × 452 artwork in `public/nakarjun-logo.jpg`. The SVG masks in `components/Intro.tsx` follow that image’s coordinates. The favicon frames the diamond in the original site’s square thumbnail.

## Content and media

- Edit the source-derived service bodies, FAQ pairs, articles and firm information in `lib/business.json`. Keep service and article ordering aligned with `lib/content.ts`.
- Short descriptions, links, service names and checklists live in `lib/content.ts`. Tamil FAQs are in `lib/faqs-ta.ts`. Page templates and Tamil summaries live in `app/[[...slug]]/page.tsx`. The English service guides group archived content by source heading in `lib/guides.ts`. The Tamil guides in this file summarise technical background and include each service scope and process. The full FAQ lists are available in both languages. The firm profile and project types are in `components/Firm.tsx`.
- The concept gallery is in `components/Projects.tsx`. Replace it with approved images and factual case studies when available. The illustrations are generated, including the studio scene. They do not depict the engineer or document actual projects. See `ART.md` for source prompts. The interactive model is a schematic Three.js illustration, unsuitable for measurement or construction.
- Copy and media are file-based. Rebuild after changes. The app uses no WordPress runtime or admin panel.

## Contact and launch review

With blank settings the consultation form creates a reviewable email draft and a copy option. Delivery requires the visitor to send the draft. To enable server delivery, use the variables in `.env.example` in the hosting platform or an untracked `.env.local`. Configure SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD and an authorized SMTP_FROM. Set ENQUIRY_TO to the approved destination. Set WHATSAPP_NUMBER to a verified international number using digits only to show the link. Supply settings at build and runtime, then rebuild. Test delivery with a controlled recipient before publishing.

The server uses a per-process request limit. For multiple instances use a shared limit at the host and configure trusted proxy IP headers. No submissions are saved to a local database.

Before launch, confirm the business spelling, the written 4/190-A address versus the old 2/95 A map query, phone, preferred inbox, office hours, credentials, testimonials and operating figures. The preview uses the logo spelling, written address, original phone number and contact-page inbox. The office map link searches the written address. Confirm the 99% success figure, its timeframe and calculation method before publication. Check the Tamil copy and the preliminary preparation lists with the engineer. Confirm project permissions and domain ownership before pointing DNS at a host. The regular server build targets nakarjun.com for canonical URLs and its sitemap.
