# ESPCon website

The website for ESPCon (formerly JoyConESP Companion), served by GitHub Pages at https://youtubeplays.github.io/. It is plain HTML, CSS and JavaScript with no build step.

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
- **Contact address:** it is only shown as a picture (`assets/contact.png`) to avoid spam. Don't write it as text in any file or commit message.
- **Any content:** update `lastmod` in `sitemap.xml` and `dateModified` in `index.html`.
- **Screenshots:** start the app with `--demo --page=controls` (or another page) to take them without hardware. Each one has a 1000 px and a 1600 px wide WebP file.

The download links point to the latest release of this repository. `espcon.axonarcade.com` forwards to the same place, and the app reads its firmware feed there. So the release marked **Latest** always needs the full set of files, even when only the firmware changed: `ESPCon-Setup.exe`, `ESPCon-Portable.zip`, `releases.win.json` and the `.nupkg` packages it lists, `firmware-feed.json` with its `.sig` and `.keyid`, and the `.jcfw` packages. A firmware-only release must not be marked Latest, or the download buttons stop working.
