# Nanagokyuu Homepage

Source code for [nanagokyuu.lyraster.com](https://nanagokyuu.lyraster.com/).

Pure static personal site (vanilla HTML / CSS / ES Modules), zero build step, supporting `zh` / `en` / `ja` and light / dark themes.

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Structure

- `index.html` — Page structure and semantic markup
- `styles.css` — Layout, pixel/editorial typography, light/dark themes, and responsive rules
- `script.js` — Theme sync, scroll interactions, live UTC+8 clock, pixel optical cursor
- `i18n.js` — `zh` / `en` / `ja` translations and language switcher
- `assets/` — Hero artwork, avatar, and favicons

## License

- Source code is licensed under the [GNU Affero General Public License v3.0 (AGPL-3.0)](LICENSE).
- Illustrations (`assets/hero.*`) and personal avatar (`assets/nanagokyuu-avatar.jpg`) are not covered by the AGPL-3.0 code license and remain all rights reserved.
