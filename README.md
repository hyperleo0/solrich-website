# SOLRICH Inc. — official website

Static corporate site for **SOLRICH Inc. (주식회사 솔리치)** — AI-driven real estate intelligence: auction and public-sale valuation, short-term rental yield, and portfolio cash flow.

- Live: https://hyperleo0.github.io/solrich-website/ (GitHub Pages)
- Planned production domain: https://solrich.co.kr/

## Structure

```
index.html                  main page (EN default, EN/KR toggle)
privacy.html                privacy policy (EN + KO)
terms.html                  terms of use (EN + KO)
assets/css/styles.css       styling (charcoal / ivory / gold, serif display)
assets/js/main.js           language toggle, header state, nav, preview views, form
assets/img/hero-architecture.webp|jpg   hero photograph (local asset)
assets/favicon.svg          favicon
robots.txt                  robots
sitemap.xml                 sitemap (canonical solrich.co.kr URLs)
```

## Sections

1. Hero — full-screen photograph, serif wordmark, EN | KR toggle top right
2. Expertise — three practices
3. Platform & Architecture — reference architecture diagram (AWS/LLM pipeline) plus the interactive platform preview
4. Insights — three research briefs with dates
5. About — company copy and registration details
6. Early access — request form
7. Footer — entity, business registration number, address, contact, policies

## Notes

- No build step; fonts are system stacks (serif display + sans body), no external CDN.
- The platform preview has one tab bar and one sidebar. Both are wired to the same
  `activateView()` switch, so selecting a view in either place updates the other.
  Views: Valuation, Yield, Portfolio, Reports.
- Language: English is the default; the EN/KR toggle rewrites the page in place and stores the
  choice in `localStorage`. Text is swapped through the `data-i18n` key dictionary in `main.js`.
- The early-access form validates on the client and shows a confirmation with a request ID.
  There is no backend; a mailto link sends a copy to contact@solrich.co.kr. Connect a form
  endpoint (e.g. Formspree or an own API) before a public launch campaign.
- The `CNAME` file is intentionally absent until DNS for `solrich.co.kr` is pointed at GitHub Pages.

## Deploy

Pushing to `main` publishes automatically via GitHub Pages (branch `main`, folder `/`).

```bash
git add . && git commit -m "Update site" && git push
```
