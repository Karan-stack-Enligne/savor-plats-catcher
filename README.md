# Nimbus — Weather forecast

Nimbus is a phone-first weather app. Search any city in the world, open its current
weather, the next 24 hours and a 7-day forecast, and save the cities you care about.
It is installable as a Progressive Web App (PWA).

Final project for **420-207-TV — iOS Mobile Application 2** (Fall 2026).

**Live URL:** https://precision-pro-studio.lovable.app

<p>
  <img src="docs/screenshot-search.png" alt="Search screen with results for Montreal" width="240" />
  <img src="docs/screenshot-forecast.png" alt="Forecast screen for Montreal" width="240" />
  <img src="docs/screenshot-saved.png" alt="Saved cities screen" width="240" />
</p>

## Features

- **Search** a city by name, with a validated form (at least 2 letters, letters only).
- **Forecast screen**: current conditions, hourly strip, today's details and 7 days.
- **Saved cities** kept in `localStorage`, with their live temperature and three sort orders.
- **Settings**: light / dark / system theme, °C or °F, and "remove all saved cities".
- **Loading, error and empty states** on every screen that loads data, each with a retry.
- **Offline message** shown above the header while the device has no connection.
- **Installable**: web app manifest, icons and a service worker.

## Screens

| Path            | Screen                                  |
| --------------- | --------------------------------------- |
| `/`             | Search form and list of matching cities |
| `/city/:cityId` | Forecast detail for one city            |
| `/saved`        | Saved cities with their current weather |
| `/settings`     | Appearance, units, saved data and about |

## API

Data comes from [Open-Meteo](https://open-meteo.com/), which is free and needs no API key.

| Endpoint                                             | Used for                          |
| ---------------------------------------------------- | --------------------------------- |
| `GET https://geocoding-api.open-meteo.com/v1/search` | Cities matching the search text   |
| `GET https://geocoding-api.open-meteo.com/v1/get`    | One city by id (detail screen)    |
| `GET https://api.open-meteo.com/v1/forecast`         | Current, hourly and daily weather |

Every request goes through `src/hooks/useFetch.ts`, which calls `fetch` with
`async`/`await` inside a `useEffect` and reports `loading`, `error` or `success`.

## Run it locally

You need [Node.js](https://nodejs.org/) 20 or newer.

```sh
git clone https://github.com/Karan-stack-Enligne/precision-pro-studio.git
cd precision-pro-studio
npm install
npm run dev
```

Then open the address printed in the terminal. To see it at phone size in Chrome,
open DevTools, turn on the device toolbar and pick **iPhone 12 Pro** (390 px wide).

Other commands:

```sh
npm run build   # production build (also generates the service worker)
npm test        # unit tests (search validation, routing)
```

The service worker is only registered on the deployed site, never in development,
so the install prompt appears on the live URL.

## Project structure

```text
src/
  api/openMeteo.ts        API URLs, response types, data helpers
  hooks/useFetch.ts       fetch + loading / error / success state
  hooks/useOnlineStatus.ts
  context/                saved cities and settings (localStorage)
  components/             reusable MUI components (search form, cards, lists, navigation)
  routes/                 one file per screen
  lib/                    validation, formatting, weather codes
  pwa/                    service worker registration
  theme.ts                Material UI theme (light and dark)
public/
  manifest.webmanifest    PWA manifest
  icon-*.png              app icons
```

## Built with

- React 19 and Vite
- Material UI 9 (theme, AppBar, BottomNavigation, lists, cards, inputs)
- TanStack Router (file-based routing, via TanStack Start)
- vite-plugin-pwa (service worker)

## Sources and AI use

- Weather and geocoding data: [Open-Meteo](https://open-meteo.com/).
- Fonts: Sora and Figtree, from Google Fonts.
- Icons: Material Icons (`@mui/icons-material`).
- This app was built with the AI app builder [Lovable](https://lovable.dev), which
  generated the code from the project brief.
