# HM-OS — personal portfolio

A retro, game-styled portfolio page. Plain HTML + CSS + JavaScript: no framework, no build step, no tracking.

## Open it
Double-click `index.html`, or serve the folder:

```
python -m http.server 8765    # then open http://localhost:8765
```

## Files
| File | What it does |
|---|---|
| `index.html` | Page skeleton: status bar, hero, menu tiles, empty section containers |
| `assets/js/data.js` | **All content** (profile, skills, experience, education, languages, badges). Edit this to update the site |
| `assets/js/main.js` | Renders the sections from `data.js`, theme toggle, boot typewriter, scroll reveals, background canvas |
| `assets/js/extras.js` | Badges (saved in localStorage), toasts, WebAudio beeps, `/` console, developer mode, word trigger |
| `assets/css/styles.css` | All styling; colours are CSS variables at the top (`:root` = night, `[data-theme="day"]` = day) |

## Hidden extras
- Press `/` for the console (`help` lists commands).
- Tap the **HM** badge 7 times to enable Developer Options.
- Type `compose` or `kotlin` anywhere on the page.

## Settings
- `openToWork` in `data.js` shows an "open to roles" banner and the work-authorization line. Off by default.

## Publish on GitHub Pages
Push this folder to a repo named `<username>.github.io` (or enable Pages on any repo) and the site is live.
