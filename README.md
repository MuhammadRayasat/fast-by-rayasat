# FastByRayasat

**Live:** https://fastbyrayasat.vercel.app

A Fast.com-style internet speed test website by Muhammad Rayasat.

- Auto-starts on page load: **download first, then upload, then ping/jitter last**
- Live runtime updates every 200 ms — no mid-test delay
- Working Cancel button (aborts instantly in any phase)
- "Show more info" panel: latency, jitter, loaded latency, data used, location, test region
- IP-based nearest test region (Vercel geo headers)
- Lightweight: single HTML page, system fonts, no heavy libraries — loads fast with minimal load

## Tech

- Static `index.html` served from Vercel's edge network
- Vercel Edge Functions in `api/`: `ping`, `download` (streaming random bytes), `upload`, `info`
- Test endpoints disable cache/compression so measurements stay accurate

## Deploy on Vercel

1. Import this repository in Vercel (or run `vercel deploy`).
2. No build command or environment variables needed — it's a static page + Edge Functions.
3. The site goes live at your Vercel address (e.g. `fastbyrayasat.vercel.app`).

## Notes

- Each test transfers up to ~50 MB download / ~20 MB upload. Watch your Vercel bandwidth usage if the site gets heavy traffic.
- Results depend on distance to the nearest edge region, Wi-Fi quality, and device.
