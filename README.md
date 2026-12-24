# JoyConESP website

The website for JoyConESP Companion, served by GitHub Pages at https://youtubeplays.github.io/. It is plain HTML, CSS and JavaScript with no build step.

| File | Purpose |
|---|---|
| `index.html` | The page, including its structured data (JSON-LD) |
| `assets/` | Styles, script, font, icons and screenshots |
| `llms.txt`, `llms-full.txt` | Summary and full guide for language models |
| `robots.txt`, `sitemap.xml` | Crawling and indexing |
| `404.html` | Not-found page |

## When you change something

- **FAQ or setup steps:** change the visible text and the matching JSON-LD in `index.html`, then `llms-full.txt`.
- **User guide:** `llms-full.txt` contains a copy of `companion/docs/USER-GUIDE.md`.
- **Any content:** update `lastmod` in `sitemap.xml` and `dateModified` in `index.html`.
- **Screenshots:** start the app with `--demo --page=controls` (or another page) to take them without hardware. Each one has a 1000 px and a 1600 px wide WebP file.

The download links always point to the latest GitHub release, so a new version needs no change here.
