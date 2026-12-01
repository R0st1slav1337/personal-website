# AGENTS.md

## Scope

Static, multilingual (kk/ru/en) personal portfolio site for Rostislav K., hosted on InfinityFree (Apache, `htdocs`, HTTPS). Plain HTML5 + CSS3 + vanilla JS ES modules only.

## Hard constraints

- NO frameworks (React/Vue/Tailwind), NO TypeScript, NO build step, NO backend.
- Only devDependency allowed: `serve`.
- No cookies, no analytics, no external scripts except Google Fonts.
- UTF-8 everywhere; semantic HTML (`header`, `nav`, `main`, `section`, `footer`).
- Mobile-first responsive CSS; no horizontal scroll at 375 px.
- Body text contrast at least 4.5:1 on the background; neon colors only for headings, borders, buttons, focus outlines.
- Animations wrapped in `@media (prefers-reduced-motion: no-preference)`.
- Visible keyboard focus outline on every link and button.

## File structure

```
index.html education.html studies.html projects.html interests.html contact.html 404.html .htaccess
i18n/{en,ru,kk}.json
assets/css/style.css  assets/js/{i18n,nav,contact}.js  assets/img/profile.jpg
README.md AGENTS.md LICENSE
```

## Conventions

- Every translatable text node has `data-i18n="dotted.key"`; attributes use `data-i18n-placeholder` / `data-i18n-aria`; `<title>` and `<meta name="description">` are keyed too.
- `i18n/en.json`, `i18n/ru.json`, `i18n/kk.json` must contain **exactly the same keys** at all times.
- English text is duplicated inline in HTML as a fallback if JS/JSON fails.
- Language detection order: `?lang=` param → `localStorage["lang"]` → `en`. Switching reloads the same page with `?lang=xx`.
- All internal links carry `data-internal` and get the current `?lang=` appended by `assets/js/i18n.js`.
- External links open in a new tab with `rel="noopener noreferrer"`.
- Mark unfinished content with a visible `[TODO]` badge so it is easy to find.
- Never include: phone number, home address, student ID, date of birth, grades, documents, fake achievements, lorem ipsum.

## Commands

```
npx serve .        # local preview (no build step exists)
```

Validate i18n key parity with a JSON key comparison before every commit.

## Acceptance criteria

- **AC-01** Switching language keeps the same page and sets `<html lang="kk|ru|en">`.
- **AC-02** Language choice is remembered on the next visit (localStorage).
- **AC-03** Education page content is complete (KBTU, NIS, Gymnasium No. 93, plans).
- **AC-04** Project links open in a new tab with `rel="noopener noreferrer"`.
- **AC-05** At least 8 subjects listed on the Studies page.
- **AC-06** No horizontal scroll at 375 px viewport; menu button is shown.
- **AC-07** Mobile menu opens and closes after a link is clicked.
- **AC-08** Invalid form shows translated errors and sends nothing.
- **AC-09** Valid form opens the visitor's mail app via `mailto:`.
- **AC-10** Keyboard focus is visible and all images have alt text.
- **AC-11** Custom 404 page with home links in all three languages.
