# Rostislav K. — Personal Portfolio

A static, multilingual (Kazakh / Russian / English, plus optional French) personal website for Rostislav, a 3rd-year Information Systems student at KBTU (Almaty, Kazakhstan). Built with plain HTML5, CSS3 and vanilla JavaScript ES modules. No frameworks, no build step.

## File structure

```
index.html          Home (hero + section cards)
education.html      Education & Plans
studies.html        University courses
projects.html       Projects
interests.html      Interests
contact.html        Contact form + Privacy statement
404.html            Custom not-found page
.htaccess           HTTPS redirect, 404 route, UTF-8, security headers, cache revalidation
i18n/en.json        English strings
i18n/ru.json        Russian strings
i18n/kk.json        Kazakh strings
i18n/fr.json        French strings (additional language)
assets/css/style.css
assets/js/main.js   Single entry point for every page (no inline scripts, needed for the CSP)
assets/js/lang-preload.js  Hides the page until KK/RU texts are applied (no English flash)
assets/js/i18n.js   Language detection, JSON loading, link rewriting
assets/js/nav.js    Mobile menu toggle
assets/js/contact.js Form validation + mailto compose
assets/img/profile.jpg     Author photo (400x400, EXIF removed)
assets/img/404-helmet.jpg  Author photo used on the 404 page
public/favicon.svg
docs/diagrams/      Mermaid sources: language-switch.mmd (sequence), components.mmd (component)
```

## Run locally

No build step is required. Any static file server works, for example:

```
npx serve .
```

Then open the printed local URL in a browser. Use `?lang=kk|ru|en|fr` to test languages.

## Deploy to InfinityFree

1. Log in to the InfinityFree control panel and open the file manager (or use FTP).
2. Upload **the contents of this folder** (not the folder itself) into `htdocs`.
3. Make sure hidden files such as `.htaccess` are uploaded too.
4. Visit your domain over HTTPS; HTTP traffic is redirected automatically.

Live site: https://krivenko-r.gamer.gd (InfinityFree free subdomain; HTTPS by the host's system-wide certificate).

## Fonts and licenses

| Font       | Used for              | License                          |
|------------|-----------------------|----------------------------------|
| Mr Dafoe   | Logo / name, 404 code | SIL Open Font License 1.10       |
| Montserrat | Headings and body     | SIL Open Font License 1.10       |

Both fonts are loaded from Google Fonts. The favicon is an original inline SVG in `public/favicon.svg` (this project, MIT). Both photos are the author's own (Krivenko Rostislav), published with his consent. No icon library is used; the menu icon is the Unicode character ☰.

## Language handling

- Priority: `?lang=` URL parameter → `localStorage` key `lang` → `en`.
- All translatable text uses `data-i18n` keys; `data-i18n-placeholder`, `data-i18n-aria` and `data-i18n-alt` cover attributes.
- All JSON language files must always contain exactly the same keys.
- English text is also hard-coded in the HTML as a no-JS fallback.
- The language chosen with the switcher is stored in the browser's localStorage (no cookies); a `?lang=` link shows its language without overwriting that choice.

## Security

- `.htaccess` sends Content-Security-Policy, X-Content-Type-Options, X-Frame-Options and Referrer-Policy headers.
- No inline scripts, no secrets in the repository, no server-side form handling (the form opens the visitor's mail app).

## License

MIT — see [LICENSE](LICENSE).

## Automated checks

[![Site checks](https://github.com/R0st1slav1337/personal-website/actions/workflows/checks.yml/badge.svg)](https://github.com/R0st1slav1337/personal-website/actions/workflows/checks.yml)

Every push runs `.github/workflows/checks.yml` on GitHub Actions:

1. `node scripts/check-site.mjs` (no dependencies): identical keys in all language files, every `data-i18n` key exists and every key is used, one `<h1>`, `lang`, charset and title on every page, alt text on every image, `rel="noopener"` on new-tab links, no inline scripts, handlers or style attributes (CSP), no TODO / lorem ipsum, no broken local links or assets.
2. W3C Nu HTML Checker (via `html5validator`) on all HTML pages.

Run the first check locally with `npm run check` or `node scripts/check-site.mjs`.
