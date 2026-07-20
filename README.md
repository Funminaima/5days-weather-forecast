# ZIP Forecast

A five-day weather forecast in three-hour increments for any US ZIP code, built
with Next.js (App Router) and TypeScript. Each forecast page is rendered on the
server, per request.

Route structure: `/weather/[zip]` — for example, `/weather/90210` shows the
forecast for Beverly Hills.

## Getting started

### 1. Prerequisites

- Node.js 18.18 or newer
- A free OpenWeather API key: https://home.openweathermap.org/api_keys

### 2. Install

```bash
npm install
```

### 3. Add your API key

Edit `.env.local`:

```
OPENWEATHER_API_KEY=your_api_key_here
```

### 4. Run it

```bash
npm run dev
```

Open http://localhost:3000, enter a ZIP, or go straight to
http://localhost:3000/weather/90210.

### 5. Production build

```bash
npm run build
npm run start
```

## How it works

- **Server-side rendering.** `/weather/[zip]` is an async Server Component. It
  fetches from OpenWeather with `cache: "no-store"`, so the HTML is built fresh
  on the server for every request.
- **Data flow.** `src/lib/weather.ts` validates the ZIP, calls the Geocoding
  API to turn it into coordinates and a place name, then calls the 5-day /
  3-hour forecast endpoint. Geocoding is the supported path (ZIP lookups
  directly on the weather endpoints are deprecated), and it lets us reject
  unknown ZIPs before fetching a forecast.
- **Local time.** The API returns UTC timestamps plus the location's UTC
  offset. Slots are shifted into the location's local wall clock before being
  grouped into days, so "Mon 3 PM" reads as a local resident would see it.
- **Types.** Raw API shapes live in `src/lib/types.ts`, kept separate from the
  tidied view models the components consume.

## Project structure

```
src/
  app/
    layout.tsx              Root layout, fonts, metadata
    globals.css             Palette, required backgrounds, dark mode
    page.tsx                Home page with the ZIP search
    weather/[zip]/
      page.tsx              SSR forecast route
      loading.tsx           Streamed loading state
      page.module.css
  components/
    ZipSearch.tsx           Client island: the ZIP input
    ForecastDay.tsx         One day: header + scrollable slot row
    ForecastSlot.tsx        One 3-hour slot card
    Forecast.module.css
  lib/
    weather.ts              Fetching, validation, day grouping
    types.ts                API and view-model types
```
