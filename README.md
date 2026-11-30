# SOLRICH Inc. — official website

Static landing page for **SOLRICH Inc. (주식회사 솔리치)** — AI-powered real estate, short-term rental and auction investment analytics.

- Live: https://hyperleo0.github.io/solrich-website/ (GitHub Pages)
- Planned production domain: https://solrich.co.kr/

## Structure

```
index.html            main landing page (EN default, EN/KR toggle)
privacy.html          privacy policy (EN + KO)
terms.html            terms of use (EN + KO)
assets/css/styles.css styling (no external dependencies)
assets/js/main.js     language toggle, nav, workspace tabs, waitlist form
assets/favicon.svg    favicon
robots.txt            robots
sitemap.xml           sitemap (canonical solrich.co.kr URLs)
```

## Notes

- No build step, no external fonts, images or CDNs — every icon and chart is inline SVG or CSS.
- Language: English is the default. The EN/KR toggle rewrites the page in place and stores the choice in `localStorage`.
- The early-access form validates on the client and shows a confirmation with a request ID. There is no backend; a mailto link sends a copy to contact@solrich.co.kr. Connect a form endpoint (e.g. Formspree/own API) before a public launch campaign.
- The `CNAME` file is intentionally absent until DNS for `solrich.co.kr` is pointed at GitHub Pages.

## Deploy

Pushing to `main` publishes automatically via GitHub Pages (branch `main`, folder `/`).

```bash
git add . && git commit -m "Update site" && git push
```
