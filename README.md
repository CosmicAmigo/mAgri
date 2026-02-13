# Shamba Smart (HTML/JS/CSS Edition)

Shamba Smart is now a **multi-page, mobile-first PWA built entirely with HTML, CSS, and vanilla JavaScript**.

## Pages
- `index.html` – profile/login + quick navigation
- `guides.html` – crop/livestock care guides with search + cache
- `scanner.html` – image upload + local diagnosis history
- `weather.html` – live weather and pest risk via Open-Meteo
- `market.html` – live commodity pulls + region filter + mini trend bars
- `community.html` – farmer posts, likes, messaging, negotiation status
- `planner.html` – crop suggestions, yield and profit estimate
- `alerts.html` – consolidated notifications

## Offline-first behavior
- Service worker (`sw.js`) caches shell/pages
- LocalStorage cache for guides, weather, market, scans, posts, chat, planner, alerts
- When offline, pages fallback to cached content

## Run
Use any static server, for example:

```bash
python3 -m http.server 8080
```

Then open:
- `http://localhost:8080/index.html`

## Notes
- Dynamic updates are fetched from public APIs when online.
- Data is periodically refreshed by user action and cached locally for low-connectivity use.
