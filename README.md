# site-encalis

A static website built with [Eleventy](https://www.11ty.dev/), based on the [Eleventy Excellent](https://github.com/madrilene/eleventy-excellent) starter, with [Sveltia CMS](https://github.com/sveltia/sveltia-cms) for content editing.

Branded as **encalis** (CFO landing page). Bracketed values such as `[N]`, `[YOUR PRICE]` and `[YOUR EMAIL]` in `src/pages/*.njk` are placeholders to fill in; they render highlighted until replaced.

The encalis pages are a 1:1 port of the encalis design and do not use the modular section system:

- `/` chooser (`src/pages/index.njk`), `/cfo/` Finance page (`src/pages/cfo.njk`), `/cio/` IT page (`src/pages/cio.njk`).
- Content: each page's front matter (header nav in `nav`, header button in `header_cta`).
- Shared sections (hero, method, FAQ, booking form …): macros in `src/_includes/landing/macros.njk`.
- Layout: `src/_layouts/landing.njk`, with header and footer in `src/_includes/landing/`.
- Styles: `src/assets/css/local/landing.css`. Only this file (plus the fonts) is loaded on the homepage, so the starter's global CSS cannot change its look.
- The booking form posts to `call.action` in the front matter. While that is empty, the button does nothing.

## Local development

Requires Node.js 24 or newer.

```bash
npm install
npm run start
```

The site runs at `http://localhost:8080/`.

Build for production with `npm run build` (output goes to `_site`).

## Making it your own

| What | Where |
| --- | --- |
| Site name, description, theme color | `src/_data/meta.js` |
| Call-to-action link, analytics, newsletter endpoint | `src/_data/meta.yaml` |
| Company address and contact email | `src/_data/personal.yaml` |
| Navigation | `src/_data/navigation.yaml` |
| Cookie banner text | `src/_data/consent.yaml` |
| Logo (header) | wordmark in `src/_includes/partials/header.njk`, styled in `src/assets/css/global/blocks/site-logo.css` |
| Fonts (Source Serif 4, Geist, Geist Mono) | `src/assets/fonts/`, `src/assets/css/global/base/fonts.css`, `src/_data/designTokens/fonts.json` |
| Favicon source | `src/assets/svg/brand/logo-spaced.svg`, then run `npm run favicons` |
| Default social image | `src/assets/images/template/opengraph-default.jpg` |
| Background images for hero / CTA sections | `src/assets/images/backgrounds/` |
| Colors | `src/_data/designTokens/colorsBase.json`, then run `npm run colors`. Token names are kept from the starter: `Teal` = encalis blue `#2f5f94`, `Navy` = ink `#111827`, `Purple` = amber `#b7832f`, `Gray` = warm neutral |
| Page surface and text colors (light mode) | `src/assets/css/global/base/variables.css` |
| Privacy policy and imprint | `src/pages/privacy.md`, `src/pages/legal.md` |

### Optional integrations (all off by default)

Set these in `src/_data/meta.yaml`:

- `gtm_id`: a Google Tag Manager container ID. It loads only after the visitor accepts marketing cookies.
- `plausible_domain`: the domain registered in Plausible Analytics.
- `newsletter_endpoint`: the URL the newsletter form posts to (for example a HubSpot Forms submit URL).

### CMS

The CMS lives at `/admin_content/` (edits the `content` branch) and `/admin_dev/` (edits the `dev` branch). Set `backend.repo` in `src/admin_content/config.yml` and `src/admin_dev/config.yml` to your GitHub repository.

## Content

- Blog posts: `src/posts/`
- Case studies: `src/case_studies/`
- Team members (also used as post authors): `src/team/`
- Pages: `src/pages/`

Each folder contains one sample entry to copy from.

## License

See [LICENSE.MD](LICENSE.MD).
