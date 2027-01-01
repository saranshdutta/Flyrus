# FlyRus

**Explore Russia. Experience More.**

FlyRus is a Russia-focused travel and services website that brings trip planning, flight enquiries, currency services and education-related guidance together in one place. The experience is designed to help visitors explore destinations such as Moscow, Saint Petersburg and Murmansk, discover travel packages and make an enquiry through a single point of contact.

> **Project status:** Website and repository describe an enquiry-led service experience. Contact details and social profile URLs in the current site configuration are marked as placeholders; they must be replaced and verified before treating those channels as live.

## What the website covers

- **Russia tours and packages** — travel ideas for Moscow, Saint Petersburg, Murmansk and other destinations, including group and graduation packages.
- **Northern Lights trips** — information about aurora-focused trips around Murmansk and the Barents Sea coast, with a clear note that sightings depend on weather and solar activity.
- **Flight booking enquiries** — visitors can request international and domestic flight options.
- **Forex and bank-transfer assistance** — enquiry-led support for currency exchange and transfers, subject to applicable checks and local rules.
- **Study MBBS in Russia** — admissions guidance covering initial profile discussions, application preparation and travel planning.
- **Work-opportunity guidance** — general information for people exploring work in Russia; the site does not promise jobs or placements.
- **Destination gallery and contact flow** — visual destination content and a central enquiry section.

## Experience and implementation

The homepage is structured around a cinematic travel presentation, destination discovery, service sections, editorial imagery and a central contact area. Interactive elements include responsive navigation, motion-led reveals, video presentation controls, sliding tour cards and aircraft-window-style study content.

### Technology

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Getting started

### Requirements

- Node.js compatible with the installed Next.js version
- npm

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Configuration before launch

The site content and business details are centralised in `src/config/site.ts`.

Before publishing a production instance:

1. Set `NEXT_PUBLIC_SITE_URL` to the canonical production URL.
2. Replace the placeholder WhatsApp number and email address, and set the corresponding `isPlaceholder` flags to `false` only after verifying the destinations.
3. Add the official Instagram, Facebook, YouTube and Telegram URLs when those profiles exist.
4. Verify all service descriptions, financial-service wording, admissions information, prices and legal requirements with the business owner.
5. Confirm that all enquiry links work on desktop and mobile.

Do not publish sample contact details as real business contact information. Do not imply guaranteed aurora sightings, admissions, employment, visa outcomes, exchange rates or transfer availability.

## Media attribution

The project includes locally stored photos and video assets. See [MEDIA_CREDITS.md](./MEDIA_CREDITS.md) for the asset-by-asset source and licence information. Preserve required attribution and licence terms when reusing or modifying those assets.

## Repository

[github.com/saranshdutta/Flyrus](https://github.com/saranshdutta/Flyrus)

---

*FlyRus — Explore Russia. Experience More.*
