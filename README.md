# ViRaMockup

**ViRaMockup is a single GitHub Pages site that hosts many HTML mockups.** Each mockup sits in its own folder. One loader page (`index.html`) reads the mockup name from the URL, fetches that folder's `index.html`, and swaps it in, so the mockup's CSS, JavaScript and images work just as if you had opened the file directly.

You don't need a build step or a server. Add a folder, push, and share the link.

- **Live site:** https://ruzoowzy.github.io/ViRaMockup/
- **Repository:** https://github.com/RuzoOwzy/ViRaMockup

## Mockups in this repo

| Mockup | Link | What it is |
| --- | --- | --- |
| `template` | https://ruzoowzy.github.io/ViRaMockup/template | Starter to copy. Shows the folder layout, assets and a second page. |
| `VDesk` | https://ruzoowzy.github.io/ViRaMockup/VDesk | VDesk IT help desk: screens and components. |

## Mockup URLs

The mockup name is its **folder name** inside `mockups/`. All of these open `mockups/template/index.html`:

| Form | Example |
| --- | --- |
| Path (recommended) | https://ruzoowzy.github.io/ViRaMockup/template |
| Short query | https://ruzoowzy.github.io/ViRaMockup/?m=template |
| Long query | https://ruzoowzy.github.io/ViRaMockup/?mockup=template |
| Hash | https://ruzoowzy.github.io/ViRaMockup/#template |

After loading, the address bar always shows the path form.

**Extra pages.** Any other `.html` file in the mockup folder can be opened by adding its name, without `.html`:

| URL | File it loads |
| --- | --- |
| https://ruzoowzy.github.io/ViRaMockup/template/details | `mockups/template/details.html` |
| https://ruzoowzy.github.io/ViRaMockup/?m=template/details | same |

**Hash routes are kept.** A mockup that navigates with `#...` (VDesk uses `#/C/c-ticket`) can be linked straight to a screen: https://ruzoowzy.github.io/ViRaMockup/VDesk#/C/c-ticket

**Upper and lower case.** GitHub Pages is case-sensitive, but the loader falls back to the folder's real casing if it's listed in `mockups/index.json`. So `/vdesk` also opens `VDesk`.

With no name (https://ruzoowzy.github.io/ViRaMockup/), the page lists every mockup.

## Adding a mockup

1. **Copy the template folder** and rename it. The folder name becomes the URL.

   ```powershell
   Copy-Item -Recurse mockups\template mockups\my-mockup
   ```

   Names may use letters, digits, `-`, `_` and `.` (no spaces).

2. **Put the first page in `index.html`.** This file is required. A single-file mockup can be just this one file:

   ```powershell
   New-Item -ItemType Directory mockups\my-mockup
   Copy-Item C:\path\to\My-Mockup.html mockups\my-mockup\index.html
   ```

3. **Organize the rest however you like** inside the folder:

   ```
   mockups/my-mockup/
   ├── index.html      ← first page (required)
   ├── settings.html   ← extra page → /ViRaMockup/my-mockup/settings
   ├── css/
   │   └── style.css
   ├── js/
   │   └── app.js
   └── images/
       └── logo.svg
   ```

4. **Use relative paths** for everything the mockup loads: `css/style.css`, `images/logo.svg`, `js/app.js`. The loader adds `<base href=".../mockups/my-mockup/">`, so these resolve inside the mockup's folder. Don't start paths with `/`, because that points at `ruzoowzy.github.io/`, outside this repo. If a mockup has its own `<base>` tag, the loader leaves it alone.

5. **Link between pages** with `../../my-mockup/settings` (pretty URL) or `settings.html` (direct file). Both work. See `mockups/template/` for examples.

6. **Add it to the list** in `mockups/index.json`:

   ```json
   { "name": "my-mockup", "title": "My mockup", "description": "One line about it." }
   ```

   `name` must match the folder name exactly. If `index.json` is ever missing, the home page lists folders through the GitHub API instead.

7. **Preview locally** (optional, see below), then commit and push. GitHub Pages republishes within about a minute.

   ```powershell
   git add -A
   ```

   ```powershell
   git commit -m "Add my-mockup"
   ```

   ```powershell
   git push
   ```

## Previewing locally

Run the bundled server (needs Node.js, no install step):

```powershell
node tools/serve.js
```

Then open http://localhost:8765/template. Like GitHub Pages, it serves `404.html` for unknown paths, so pretty URLs work. Opening `index.html` straight from disk (`file://`) won't work, because browsers block `fetch` there.

## Repository layout

```
ViRaMockup/
├── index.html        ← the loader (home page and mockup host)
├── 404.html          ← turns /ViRaMockup/<name> into the loader with ?p=<name>
├── .nojekyll         ← publish files as-is (no Jekyll processing)
├── mockups/
│   ├── index.json    ← list shown on the home page
│   ├── template/     ← starter mockup
│   └── VDesk/        ← VDesk mockup
├── Documents/        ← briefs and notes (not loaded as mockups)
└── tools/serve.js    ← local preview server
```

## How it works

1. A visitor opens `/ViRaMockup/VDesk`. GitHub Pages has no file there, so it serves `404.html`.
2. `404.html` redirects to `/ViRaMockup/?p=VDesk`, keeping any `#hash`.
3. `index.html` reads the name, fetches `mockups/VDesk/index.html`, puts the clean URL `/ViRaMockup/VDesk` back with `history.replaceState`, and adds a `<base>` tag for the folder.
4. It replaces the whole page using `document.open()`, `document.write()` and `document.close()`. Unlike `innerHTML`, this runs inline and external scripts, applies stylesheets, and fires `DOMContentLoaded` and `load`.
5. A small script added before the mockup's own scripts keeps `#hash` and `?query` URLs on the page address. Without it, `<base>` would send `href="#section"` links and `history.replaceState(…, '#/route')` calls to `/mockups/<name>/#…`.

## Caveats

- Pretty URLs briefly return HTTP 404 before the redirect. Browsers don't care, but link-preview bots and search engines see a 404. Use the `?m=` form for links shared in chat apps if previews matter.
- Code in a mockup that reads `location.pathname` sees `/ViRaMockup/<name>`, not the file path.
- Everything in this repo is public, including `Documents/`. Don't commit real customer data or secrets.
