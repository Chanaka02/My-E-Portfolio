# SEO implementation notes

This project now includes a baseline SEO setup for `https://chanaka.tech/`.

## Included

- Descriptive homepage title and meta description.
- Canonical URL pointing to `https://chanaka.tech/`.
- Robots directives and Open Graph / X (Twitter) sharing metadata.
- Person and WebSite JSON-LD structured data.
- `public/robots.txt` and `public/sitemap.xml`.
- A useful HTML fallback for visitors with JavaScript disabled.
- More descriptive alternative text for the profile portrait.

## Before / after deployment

1. Confirm `https://chanaka.tech/` is the preferred domain. Configure the hosting provider to permanently redirect `https://www.chanaka.tech/` to it (or change the canonical, sitemap and structured-data URLs consistently if `www` is preferred).
2. Confirm `https://chanaka.tech/robots.txt` and `https://chanaka.tech/sitemap.xml` are publicly accessible after deployment.
3. Add the domain property `chanaka.tech` in Google Search Console and verify it with the DNS TXT record Google provides.
4. Submit `https://chanaka.tech/sitemap.xml` in Search Console and inspect the homepage URL.
5. Replace or supplement the current portrait used for social previews with a dedicated 1200 × 630 px Open Graph image if desired.

## Current site structure limitation

The portfolio is currently a single-page React application. The sitemap therefore lists only the homepage; hash sections such as `/#projects` are not separate indexable pages. For stronger project-specific search visibility, create real routes such as `/projects/watchmark/` and `/projects/smart-food-redistribution/`, each with its own title, description, canonical URL and substantive project content.

## Validation

The source changes were reviewed, but a fresh production build could not be completed in this environment because dependency installation timed out. Run `npm ci` and `npm run build` locally before deployment.
