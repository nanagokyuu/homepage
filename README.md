# Nanagokyuu Homepage

Source code for [nanagokyuu.lyraster.com](https://nanagokyuu.lyraster.com/) — the personal space of **Nanagokyuu (花咲紫苑 / Hanasaki Shion)**.

Sister repository: [lyraster/official-site](https://github.com/lyraster/official-site) ([lyraster.com](https://lyraster.com/)).

## Features

- **Zero-build static architecture** — Pure vanilla HTML, CSS, and native ES Modules with no bundler or runtime dependencies.
- **Trilingual i18n (`zh` / `en` / `ja`)** — Auto-detects language via `?lang=`, shared cookie, `localStorage`, or browser locale, and dynamically loads Japanese fonts on demand.
- **Adaptive light & dark themes** — Follows `prefers-color-scheme` with instant pre-paint initialization (no flash of wrong theme), manual override, and cross-subdomain sync across `*.lyraster.com`.
- **Editorial & pixel-accented UI** — Living adaptive header, scroll-expanding nocturnal interests chamber, hairline architectural project ledger, live `UTC+8` clock, pixel-stepped 45° optical reticle cursor, and `prefers-reduced-motion` support.

## Project Structure

```text
.
├── index.html          # Semantic markup, pre-paint theme/lang bootstrap
├── styles.css          # Design tokens, light/dark themes, layout, responsive rules
├── script.js           # Theme sync, scroll choreography, UTC+8 clock, optical cursor
├── i18n.js             # zh / en / ja dictionary, language menu, cross-subdomain sync
├── assets/             # Hero artwork, avatar, and PNG favicons
├── favicon.ico         # Classic favicon
├── apple-touch-icon.png
├── LICENSE             # GNU AGPL-3.0 license (source code)
└── ASSETS-LICENSE.md   # Copyright terms for non-code artwork & personal assets
```

## Local Preview & Deployment

Serve the directory with any static HTTP server (ES Modules require HTTP rather than `file://`):

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

The site is pure static files and can be deployed directly to Cloudflare Pages, GitHub Pages, Vercel, or Nginx.

> **Cache busting note:** When modifying `styles.css`, `script.js`, or `i18n.js`, keep the `?v=...` query strings synchronized across `index.html` (`<link>` / `modulepreload` / `<script>`) and the `import` statement in `script.js`.

## Forking & Customization

If you fork this repository to build your own site under the AGPL-3.0 code license, please make sure to replace all personal and domain-specific items before publishing:

- Artwork, avatar, and favicons (`assets/hero.*`, `assets/nanagokyuu-avatar.jpg`, `favicon.ico`, `apple-touch-icon.png`, `assets/favicon-*.png`)
- Personal copy, social links, project entries, and contact email in `index.html` and `i18n.js`
- `canonical` / Open Graph URLs in `index.html`
- `.lyraster.com` cross-subdomain cookie logic in `index.html`, `script.js`, and `i18n.js`

## License

- **Source code** is intentionally licensed under the [GNU Affero General Public License v3.0 (AGPL-3.0)](LICENSE).
- **Artwork, avatar, icons, and personal identity content** are **All Rights Reserved** and are not covered by AGPL-3.0. See [ASSETS-LICENSE.md](ASSETS-LICENSE.md) for full details.

## Contact

- Email: `nanagokyuu@lyraster.com`
- Website: [nanagokyuu.lyraster.com](https://nanagokyuu.lyraster.com/)
