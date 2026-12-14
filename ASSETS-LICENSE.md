# Assets & Content License

This repository separates **source code** from **personal artwork, identity assets, and biographical content**.

## 1. Source Code — GNU AGPL-3.0

All source code in this repository (`index.html`, `styles.css`, `script.js`, `i18n.js`, and layout/interaction logic) is licensed under the [GNU Affero General Public License v3.0 (AGPL-3.0)](LICENSE).

## 2. Non-Code Assets & Personal Identity — All Rights Reserved

The following files and content are **not** covered by the AGPL-3.0 code license and remain **All Rights Reserved** by Nanagokyuu (and their respective original illustrators where applicable):

- Hero illustrations: `assets/hero.png`, `assets/hero.webp`
- Personal avatar: `assets/nanagokyuu-avatar.jpg`
- Site icons derived from personal identity marks: `favicon.ico`, `apple-touch-icon.png`, `assets/favicon-*.png`
- Personal identity text, biographical copy, handles, and names (`Nanagokyuu`, `花咲紫苑 / Hanasaki Shion`)

You may not redistribute, reuse, modify, or host these visual assets or impersonate the author without explicit prior written permission.

## 3. Requirements for Forks & Public Deployments

If you fork this repository or reuse the AGPL-3.0 source code for your own site, you must:

1. Comply with the terms of the [GNU AGPL-3.0](LICENSE) (including making modified source code publicly available).
2. Remove and replace all All-Rights-Reserved assets listed in Section 2 (`assets/hero.*`, `assets/nanagokyuu-avatar.jpg`, favicons, and personal copy).
3. Update site-specific metadata and identifiers:
   - `<link rel="canonical">`, Open Graph (`og:url`, `og:image`, `og:title`, `og:description`)
   - Cross-subdomain cookie domain (`.lyraster.com`) in `index.html`, `script.js`, and `i18n.js`
   - Contact email, project links, and social profile URLs

## Contact

For permission inquiries regarding non-code assets, please contact: `nanagokyuu@lyraster.com`.

---

## 简体中文说明

本仓库对**源代码**与**非代码美术/个人身份资产**实行分开授权：

- **源代码**：采用 [GNU AGPL-3.0](LICENSE) 开源许可。
- **美术与个人身份资产**（`assets/hero.*`、`assets/nanagokyuu-avatar.jpg`、各类站点图标以及个人自述/署名信息）：**保留所有权利（All Rights Reserved）**，不包含在 AGPL-3.0 授权范围内，未经书面许可不得复用或再分发。
- 如基于本仓库源码进行 Fork 或二次部署，请遵循 AGPL-3.0 协议，并务必替换上述所有非代码资产、个人信息、站点 URL 以及 `.lyraster.com` 域名 Cookie 配置。
- 资产授权咨询请联系：`nanagokyuu@lyraster.com`。
