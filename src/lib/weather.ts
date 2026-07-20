import {
  Forecast,
  ForecastDay,
  ForecastFetchError,
  ForecastSlot,
  GeoZipResponse,
  InvalidZipError,
  RawForecastResponse,
  RawForecastSlot,
} from "./types";

const GEO_URL = "https://api.openweathermap.org/geo/1.0/zip";
const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";

export function isValidUsZip(zip: string): boolean {
  return /^\d{5}$/.test(zip);
}

function apiKey(): string {
  const key = process.env.OPENWEATHER_API_KEY;
  if (!key) {
    throw new ForecastFetchError(
      "OPENWEATHER_API_KEY is not set. Add it to .env.local"
    );
  }
  return key;
}

// Geocode rather than passing the zip to the forecast endpoint directly:
// zip lookups on the weather endpoints are deprecated, and this gives us a
// clean place name plus a real 404 for unknown zips.
async function geocodeZip(zip: string): Promise<GeoZipResponse> {
  const res = await fetch(`${GEO_URL}?zip=${zip},US&appid=${apiKey()}`, {
    cache: "no-store",
  });

  if (res.status === 404) {
    throw new InvalidZipError(`No US location found for ZIP ${zip}.`);
  }
  if (!res.ok) {
    throw new ForecastFetchError(`Geocoding failed (${res.status}).`);
  }
  return (await res.json()) as GeoZipResponse;
}

async function fetchRawForecast(
  lat: number,
  lon: number
): Promise<RawForecastResponse> {
  // no-store keeps this dynamic, so the page renders on the server per request.
  const res = await fetch(
    `${FORECAST_URL}?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey()}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new ForecastFetchError(`Forecast request failed (${res.status}).`);
  }
  return (await res.json()) as RawForecastResponse;
}

// The API is all UTC. Add the city's offset and read with the UTC getters to
// get the location's local wall clock, independent of where the server sits.
function toLocalWallClock(utcSeconds: number, tzOffsetSeconds: number): Date {
  return new Date((utcSeconds + tzOffsetSeconds) * 1000);
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function dayKey(d: Date): string {
  const month = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${d.getUTCFullYear()}-${month}-${day}`;
}

function dayLabel(d: Date): string {
  return `${WEEKDAYS[d.getUTCDay()]}, ${
    MONTHS[d.getUTCMonth()]
  } ${d.getUTCDate()}`;
}

function timeLabel(d: Date): string {
  let hour = d.getUTCHours();
  const suffix = hour < 12 ? "AM" : "PM";
  hour = hour % 12 || 12;
  return `${hour} ${suffix}`;
}

function toSlot(raw: RawForecastSlot, tzOffset: number): ForecastSlot {
  const local = toLocalWallClock(raw.dt, tzOffset);
  return {
    timestamp: raw.dt * 1000,
    timeLabel: timeLabel(local),
    tempF: Math.round(raw.main.temp),
    feelsLikeF: Math.round(raw.main.feels_like),
    humidity: raw.main.humidity,
    windMph: Math.round(raw.wind.speed),
    precipPct: Math.round(raw.pop * 100),
    description: raw.weather[0]?.description ?? "",
    icon: raw.weather[0]?.icon ?? "01d",
  };
}

function groupIntoDays(raw: RawForecastResponse): ForecastDay[] {
  const timeZone = raw.city.timezone;

  // Turn every raw entry into a clean slot, and tag it with its day.
  const slotsWithDay = raw.list.map((item) => {
    const local = toLocalWallClock(item.dt, timeZone);
    return {
      key: dayKey(local),
      label: dayLabel(local),
      slot: toSlot(item, timeZone),
    };
  });

  // Collect the unique days, in the order they first appear.
  const dayKeys: string[] = [];
  for (const entry of slotsWithDay) {
    if (!dayKeys.includes(entry.key)) {
      dayKeys.push(entry.key);
    }
  }

  // For each day, gather its slots and work out the high and low.
  return dayKeys.map((key) => {
    const entriesForDay = slotsWithDay.filter((entry) => entry.key === key);
    const slots = entriesForDay.map((entry) => entry.slot);
    const temps = slots.map((s) => s.tempF);

    return {
      key,
      label: entriesForDay[0].label,
      highF: Math.max(...temps),
      lowF: Math.min(...temps),
      slots,
    };
  });
}

export async function getForecast(zip: string): Promise<Forecast> {
  if (!isValidUsZip(zip)) {
    throw new InvalidZipError(
      `"${zip}" is not a valid US ZIP code. Enter five digits, like 90210.`
    );
  }

  const geo = await geocodeZip(zip);
  const raw = await fetchRawForecast(geo.lat, geo.lon);

  return {
    location: { name: geo.name, zip: geo.zip, country: geo.country },
    days: groupIntoDays(raw),
  };
}
