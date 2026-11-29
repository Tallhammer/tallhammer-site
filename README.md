# tallhammer.com

Tallhammer's company page: a static [Astro](https://astro.build) site, deployed to GitHub Pages on every push to
`main` (`.github/workflows/deploy.yml`) and served at https://tallhammer.com. Set up the same way as
[knotline-site](https://github.com/Tallhammer/knotline-site).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

- Page: `src/pages/index.astro`. Web3Forms key for the contact form: `src/site.ts`.
- Brand: the Tallhammer wordmark (`src/components/TallhammerLogo.astro`), Manrope (bundled, SIL OFL) and the
  palette in `src/styles/global.css`, shared with knotline.io. Tallhammer orange is the wordmark's dot. The Knotline
  section uses the Knotline mark (`src/components/Mark.astro`) with the "knotline by Tallhammer" lockup.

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
