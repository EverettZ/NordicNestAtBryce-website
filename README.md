# The Nordic Nest at Bryce

A React + TypeScript listing website for The Nordic Nest in Basye, Virginia. A distinct lodge-inspired design uses charcoal, burgundy, warm stone tones, a custom monogram, clean sans-serif typography, and property photography. Content focuses on multigenerational gatherings, the theater and game room, outdoor amenities, and the separate apartment. The responsive site includes an accessible gallery and an optional soundtrack. Booking buttons open [The Nordic Nest on Airbnb](https://www.airbnb.com/rooms/1680455604549877304).

## Local development

```sh
sh scripts/npm ci
sh scripts/npm run dev
```

The npm wrapper uses the ignored project-local Node runtime when available. For a fresh checkout, install Node 26.13.1 or run `sh scripts/setup-node.sh` to download the official, checksum-verified runtime.

## Build and verify

```sh
SITE_URL=https://nordicnest.atbryce.com/ sh scripts/npm run build
SITE_URL=https://nordicnest.atbryce.com/ sh scripts/npm run check:content
sh scripts/npm run preview -- --port 4174
```

The build type-checks the project, bundles static assets, prerenders the full page, and generates canonical URLs, social metadata, sitemap.xml, and robots.txt from SITE_URL. Without SITE_URL, local preview works without claiming an unconfigured canonical domain.

## Edit the website

- `src/content.ts`: property facts, bedrooms, amenities, FAQs, and destination links.
- `src/App.tsx`: page layout and gallery.
- `src/styles.css`: Nordic Nest’s independent visual design and responsive layouts.
- `photos/source-map.json`: selected Airbnb originals and their captions.
- `photos/lake.json`: shared Lake Laura landscape metadata.
- `src/photos.json`: generated responsive photo manifest.

Property information and 16 selected photo entries were checked against the owner-supplied Airbnb listing on December 14, 2026. The exterior and fire-pit entries use the same photograph with separate captions. The Lake Laura landscape is retained from the Basecamp project because both homes share this destination. No other Basecamp property photographs are used.

The supplied listing photographs are mostly 720 pixels wide or smaller. Responsive variants preserve their resolution without enlargement. Original local files are ignored under `photos/originals/`; optimized published images are committed under `public/images/`. To regenerate, restore matching original files and run `sh scripts/npm run photos`. Retain image usage rights with the property owner.

The optional instrumental soundtrack is shared from the Basecamp project and renamed for this site; it is not newly generated. It appears in the footer and plays only after a visitor chooses to start it. Fonts are self-hosted with their licenses under `public/licenses/`. Analytics remains disconnected unless this repository’s own GA_MEASUREMENT_ID variable is configured; visitors must opt in before measurement loads.

## Deployment

Repository: https://github.com/EverettZ/NordicNestAtBryce-website

Custom domain: https://nordicnest.atbryce.com/

The custom hostname is attached to this repository’s GitHub Pages deployment. Squarespace DNS has a separate CNAME record with name `nordicnest` and value `everettz.github.io`. Its certificate is approved and HTTPS is enforced. Basecamp uses its own repository and `basecamp` DNS record; deploying this project does not update Basecamp.

The GitHub Actions workflow builds and checks the site, then deploys `dist/` to GitHub Pages on pushes to main. Set Settings → Pages → Source to GitHub Actions. It reads the configured Pages URL for metadata. The workflow reads the Pages custom domain for canonical and social metadata; rerun it after changing the domain. This project intentionally does not copy Basecamp’s CNAME, Search Console verification, analytics identifier, or Git history.

No backend, booking API keys, database, or payment handling is needed. Live pricing, availability, reservations, and house rules remain on Airbnb.
