# Colorado Neighborhood Guide — web app

Nick Bruce's client guide as an installable web app (adds to iPhone and Android home screens, works offline).

## Files
- index.html — the app
- data/guide.json, data/relocation.json, data/market.json — content and market data (refreshed weekly)
- manifest.webmanifest, sw.js, icons/ — home screen install and offline support

## Hosting
Serve this folder as a static site over HTTPS (GitHub Pages, Netlify or any web host).
Planned address: https://guide.nicksellsdenver.com

## Updating
Only the files in data/ change week to week. The app always loads the newest data and keeps a copy for offline use.
