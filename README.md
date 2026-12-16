# Colorado Neighborhood Guide — web app

Nick Bruce's client guide as an installable web app (adds to iPhone and Android home screens, works offline).

## Files
- index.html — the app
- data/guide.json, data/relocation.json, data/market.json — content and market data (refreshed weekly)
- manifest.webmanifest, sw.js, icons/ — home screen install and offline support

## Hosting
Serve this folder as a static site over HTTPS (GitHub Pages, Netlify or any web host).
Planned address: https://nickcurates.com

## Updating
Only the files in data/ change week to week. The app always loads the newest data and keeps a copy for offline use.

## Data note (Dec 15, 2026)
The website reads guide, dining, local and quiz data from data/v131/ (104 places). The files directly in data/ stay at the older 79 place version for now, because the Curated: Colorado 1.3 app reads them and can't show the new Boulder places. Once most people have the 1.3.1 app, copy data/v131/*.json over data/ and point the website back to data/.
