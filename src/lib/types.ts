// Raw API shapes (as OpenWeather returns them) and the view models the UI uses.

export interface GeoZipResponse {
  zip: string;
  name: string;
  lat: number;
  lon: number;
  country: string;
}

export interface RawForecastSlot {
  dt: number;
  dt_txt: string;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
  };
  weather: Array<{ id: number; main: string; description: string; icon: string }>;
  wind: { speed: number; deg: number; gust?: number };
  pop: number;
  visibility?: number;
}

export interface RawForecastResponse {
  list: RawForecastSlot[];
  city: {
    name: string;
    country: string;
    timezone: number; // shift from UTC, in seconds
    sunrise: number;
    sunset: number;
  };
}

export interface ForecastSlot {
  timestamp: number;
  timeLabel: string;
  tempF: number;
  feelsLikeF: number;
  humidity: number;
  windMph: number;
  precipPct: number;
  description: string;
  icon: string;
}

export interface ForecastDay {
  key: string;
  label: string;
  highF: number;
  lowF: number;
  slots: ForecastSlot[];
}

export interface Forecast {
  location: { name: string; zip: string; country: string };
  days: ForecastDay[];
}

export class InvalidZipError extends Error {}
export class ForecastFetchError extends Error {}
