# Rostislav K. — Personal Portfolio

A static, multilingual (Kazakh / Russian / English) personal website for Rostislav, a 3rd-year Information Systems student at KBTU (Almaty, Kazakhstan). Built with plain HTML5, CSS3 and vanilla JavaScript ES modules. No frameworks, no build step.

## File structure

```
index.html          Home (hero + section cards)
education.html      Education & Plans
studies.html        University courses
projects.html       Projects (with TODO markers)
interests.html      Interests
contact.html        Contact form + Privacy statement
404.html            Custom not-found page
.htaccess          HTTPS redirect, 404 route, UTF-8, caching
i18n/en.json        English strings
i18n/ru.json        Russian strings
i18n/kk.json        Kazakh strings
assets/css/style.css
assets/js/i18n.js   Language detection, JSON loading, link rewriting
assets/js/nav.js    Mobile menu toggle
assets/js/contact.js Form validation + mailto compose
assets/img/profile.jpg  Placeholder photo (replace with a real one)
public/favicon.svg
```

## Run locally

No build step is required. Any static file server works, for example:

```
npx serve .
```

Then open the printed local URL in a browser. Use `?lang=kk|ru|en` to test languages.

## Deploy to InfinityFree

1. Log in to the InfinityFree control panel and open the file manager (or use FTP).
2. Upload **the contents of this folder** (not the folder itself) into `htdocs`.
3. Make sure hidden files such as `.htaccess` are uploaded too.
4. Visit your domain over HTTPS; HTTP traffic is redirected automatically.

## Fonts and licenses

| Font       | Used for              | License                          |
|------------|-----------------------|----------------------------------|
| Mr Dafoe   | Logo / name, 404 code | SIL Open Font License 1.10       |
| Montserrat | Headings and body     | SIL Open Font License 1.10       |

Both fonts are loaded from Google Fonts. The favicon is an original inline SVG in `public/favicon.svg` (this project, MIT). The profile photo placeholder is generated locally; replace `assets/img/profile.jpg` with your own photo.

## Language handling

- Priority: `?lang=` URL parameter → `localStorage` key `lang` → `en`.
- All translatable text uses `data-i18n` keys; `data-i18n-placeholder` and `data-i18n-aria` cover attributes.
- The three JSON files must always contain exactly the same keys.
- English text is also hard-coded in the HTML as a no-JS fallback.
- The chosen language is stored in the browser's localStorage (no cookies).

## License

MIT — see [LICENSE](LICENSE).
