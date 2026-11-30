# ViRaMockup

One page on GitHub Pages that hosts many HTML mockups.

Live: https://ruzoowzy.github.io/ViRaMockup/

## Opening a mockup

All of these load `mockups/my-mockup.html`:

| URL | Notes |
| --- | --- |
| `/ViRaMockup/my-mockup` | Pretty URL (recommended) |
| `/ViRaMockup/?m=my-mockup` | Short query form |
| `/ViRaMockup/?mockup=my-mockup` | Long query form |
| `/ViRaMockup/#my-mockup` | Hash form, never touches 404.html |

With no name, the page lists the mockups.

## Adding a mockup

1. Put a complete HTML document at `mockups/<name>.html`. Names may use letters, digits, `-`, `_` and `.`.
2. Put its CSS, JS and images in `mockups/assets/` (or anywhere under `mockups/`) and reference them with **relative** paths, e.g. `assets/<name>.css`. The loader adds `<base href=".../mockups/">` so they resolve correctly. If the mockup has its own `<base>` tag, the loader leaves it alone.
3. Add an entry to `mockups/index.json` so it shows in the list (if that file is missing, the list falls back to the GitHub API).
4. Commit and push. Pages republishes within a minute or so.

## How it works

- `index.html` reads the name from the URL, fetches `mockups/<name>.html`, and replaces the whole document with `document.open()` / `document.write()` / `document.close()`. Unlike `innerHTML`, this runs the mockup's inline and external scripts, applies its styles, and fires `DOMContentLoaded` / `load`.
- GitHub Pages has no server-side rewrites, so `/ViRaMockup/my-mockup` hits `404.html`. That page redirects to `/ViRaMockup/?p=my-mockup`, and the loader then puts the pretty URL back with `history.replaceState`.
- `.nojekyll` turns off Jekyll so files and folders starting with `_` are published as is.

## Caveats

- Pretty URLs return HTTP 404 before the redirect. Browsers don't mind, but link-preview bots and search engines will see a 404. Use `?m=` for links you share in chat apps if previews matter.
- Root-absolute paths in a mockup (`/assets/x.css`) point at `ruzoowzy.github.io/assets/...`, outside this repo. Use relative paths.
- Code in a mockup that reads `location.pathname` sees `/ViRaMockup/<name>`, not `/ViRaMockup/mockups/<name>.html`.
- To preview locally you need a static server that serves `404.html` for unknown paths (like GitHub Pages does), or use the `?m=` form with any static server. Opening `index.html` from disk (`file://`) won't work because `fetch` is blocked there.
