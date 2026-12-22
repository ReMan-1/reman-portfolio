# Reman Pariyar — Portfolio 2026

Editorial collage & zine-style personal portfolio built with semantic HTML, CSS, and vanilla JavaScript. Fully responsive and ready for GitHub Pages.

## Structure
- `index.html` — Semantic sections, SEO meta tags, Open Graph/Twitter cards, and Schema.org `Person` + `ProfilePage` JSON-LD.
- `styles.css` — Crumpled grid paper background, torn-paper SVG dividers, red Figma-style selection box, skills tiles, and tilted Polaroid gallery cards.
- `script.js` — Floating quick navigation, click-to-copy email button, and project lightbox modal.
- `assets/images/` — Title cutout (`hero-face-cutout.png`), transparent portrait cutout (`headshot-cutout.png`), social preview banner (`og-preview.png`), and `projects/`.
- `robots.txt` & `sitemap.xml` — Search engine discovery files.

## Hosting on GitHub Pages
1. Push this folder to your GitHub repository (`ReMan-1.github.io` for root URL, or any repo name).
2. In GitHub **Settings → Pages**, deploy from the `main` branch (`/ (root)`).
3. If deploying to a project subpath (e.g. `https://reman-1.github.io/my-portfolio/`), update the `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD URLs in `index.html`, and `sitemap.xml` / `robots.txt` to match that full URL.

## Easy Editing
- **Text, skills, education, experience, and projects:** Edit directly in `index.html`.
- **Theme colors or grid spacing:** Edit CSS custom properties under `:root` in `styles.css`.
- **ReMan Social / ReMan Vault screenshots:** Replace `./assets/images/projects/reman-social.svg` and `./assets/images/projects/reman-vault.svg` (and update their `src` / `data-img` attributes in `index.html` if using `.jpg` or `.png`).
