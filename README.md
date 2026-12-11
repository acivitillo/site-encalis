# site-encalis

A static website built with [Eleventy](https://www.11ty.dev/), based on the [Eleventy Excellent](https://github.com/madrilene/eleventy-excellent) starter, with [Sveltia CMS](https://github.com/sveltia/sveltia-cms) for content editing.

This is a clean, unbranded starting point: all copy, images and logos are placeholders.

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
| Logo (header) | `src/assets/svg/brand/logo.svg` |
| Favicon source | `src/assets/svg/brand/logo-spaced.svg`, then run `npm run favicons` |
| Default social image | `src/assets/images/template/opengraph-default.jpg` |
| Background images for hero / CTA sections | `src/assets/images/backgrounds/` |
| Colors | `src/_data/designTokens/colorsBase.json`, then run `npm run colors` |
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
