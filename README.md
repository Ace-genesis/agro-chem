# AgroChem Hub

Open `index.html` through a local web server (for example VS Code Live Server) so the browser can call the public Open-Meteo APIs. No API key is required.

## Data architecture

- `js/data.js`: curated local structured records for chemical search/details and learning resources. This is deliberate: free public services do not reliably consolidate product-label instructions, PPE, and up-to-date registration for every country. Records link to authoritative sources and show **Status not verified** where an asserted regulatory status is not supported.
- `js/api.js`: one data/API boundary. It searches local records and calls Open-Meteo’s geocoding and forecast endpoints using `async/await`.
- `js/weather.js`: obtains geolocation only after permission or uses a manual place search; it calculates spray guidance from documented in-code thresholds.

## Test

1. Search `maize`, select a category, then clear filters.
2. Open any chemical card; change `?id=` to test the not-found state.
3. Use **Use my location**, deny it, then manually search a location.
4. Disable network in browser DevTools and retry weather to see error handling.

## Limitations / production next steps

Weather data is public and keyless, but its availability depends on network access. Product images are intentionally omitted because use/label rights and exact product formulations vary. For a production global database, add a reviewed backend that ingests current national regulator records and label PDFs per jurisdiction; never expose private regulator/API credentials in the browser.
