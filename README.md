# tallhammer.com

Tallhammer's company page (a short overview, Knotline and a contact form): a static [Astro](https://astro.build) site, deployed to GitHub Pages on every push to
`main` (`.github/workflows/deploy.yml`) and served at https://tallhammer.com. Set up the same way as
[knotline-site](https://github.com/Tallhammer/knotline-site).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

- Page: `src/pages/index.astro`. Web3Forms key for the contact form: `src/site.ts`.
- Brand: follows the Tallhammer Brand Kit v1_4. The wordmark and app icon are the kit's own files in `public/brand`
  (never retyped), shown by `src/components/Wordmark.astro` (Dark version by default, `on="light"` for light grounds).
  Inter is the only typeface (bundled via `@fontsource-variable/inter`).
- One fixed look, no light/dark mode: dark sections (Night) with light sections mixed in. A section gets the light
  palette with `class="light"` (white) or `class="light mist"`; tokens are in `src/styles/global.css`. Orange is only
  the period and small accents: Ember on dark, Hammer Orange on light.
- The Knotline section keeps Knotline's own mark (`src/components/Mark.astro`) and Manrope wordmark (`public/fonts`,
  SIL OFL).

## Hosting

- Repo Settings > Pages: Source **GitHub Actions**, custom domain `tallhammer.com`, **Enforce HTTPS** on.
- `public/CNAME` holds the custom domain.
- DNS at NameSilo for tallhammer.com, one record per row (Hostname empty means the bare domain):

  | Type  | Hostname | Value                  |
  | ----- | -------- | ---------------------- |
  | A     | (empty)  | `185.199.108.153`      |
  | A     | (empty)  | `185.199.109.153`      |
  | A     | (empty)  | `185.199.110.153`      |
  | A     | (empty)  | `185.199.111.153`      |
  | CNAME | `www`    | `tallhammer.github.io` |

- Email runs on Microsoft 365. Its records (MX, SPF TXT, autodiscover CNAME, DKIM selector CNAMEs, DMARC TXT) stay
  as they are.
- tallhammer.com is verified in the Tallhammer org (Settings > Pages > Verified domains) with a
  `_github-pages-challenge-tallhammer` TXT record.
