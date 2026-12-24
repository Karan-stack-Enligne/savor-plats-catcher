/**
 * Everything that knows about the Open-Meteo API lives here: the endpoint URLs,
 * the shape of the JSON it returns, and small helpers that turn the API's
 * "one array per field" format into one object per hour or per day.
 * Open-Meteo needs no API key, so nothing secret is stored in the app.
 */

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export type Units = "metric" | "imperial";

export interface City {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  country_code?: string;
  admin1?: string;
}

export interface CitySearchResponse {
  /** Missing when no city matches the search. */
  results?: City[];
}

export interface CurrentWeather {
  time: string;
  temperature_2m: number;
  apparent_temperature: number;
  relative_humidity_2m: number;
  is_day: number;
  weather_code: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
}

export interface ForecastResponse {
  current: CurrentWeather;
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
    precipitation_probability: (number | null)[];
    is_day: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: (number | null)[];
    sunrise: string[];
    sunset: string[];
    uv_index_max: (number | null)[];
  };
}

export interface CurrentOnlyResponse {
  current: Pick<CurrentWeather, "time" | "temperature_2m" | "weather_code" | "is_day">;
}

export interface HourForecast {
  time: string;
  temperature: number;
  weatherCode: number;
  isDay: boolean;
  rainChance: number;
}

export interface DayForecast {
  date: string;
  weatherCode: number;
  high: number;
  low: number;
  rainChance: number;
}

function unitParams(units: Units): string {
  return units === "imperial" ? "&temperature_unit=fahrenheit&wind_speed_unit=mph" : "";
}

/** GET /search — cities whose name matches the text typed in the search form. */
export function citySearchUrl(query: string): string {
  return `${GEOCODING_URL}/search?name=${encodeURIComponent(query)}&count=10&language=en&format=json`;
}

/** GET /get — one city by its id. The detail screen uses the id from the URL. */
export function cityByIdUrl(cityId: string): string {
  return `${GEOCODING_URL}/get?id=${encodeURIComponent(cityId)}`;
}

/** GET /forecast — current conditions, the next 24 hours and 7 days for one place. */
export function forecastUrl(city: Pick<City, "latitude" | "longitude">, units: Units): string {
  return (
    `${FORECAST_URL}?latitude=${city.latitude}&longitude=${city.longitude}` +
    "&current=temperature_2m,apparent_temperature,relative_humidity_2m,is_day,weather_code,wind_speed_10m,wind_direction_10m" +
    "&hourly=temperature_2m,weather_code,precipitation_probability,is_day&forecast_hours=24" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max" +
    "&forecast_days=7&timezone=auto" +
    unitParams(units)
  );
}

/** GET /forecast — only the current conditions, for several places in one request. */
export function currentWeatherUrl(
  cities: Pick<City, "latitude" | "longitude">[],
  units: Units,
): string {
  const latitudes = cities.map((city) => city.latitude).join(",");
  const longitudes = cities.map((city) => city.longitude).join(",");
  return (
    `${FORECAST_URL}?latitude=${latitudes}&longitude=${longitudes}` +
    "&current=temperature_2m,weather_code,is_day&timezone=auto" +
    unitParams(units)
  );
}

export function toHourlyForecast(forecast: ForecastResponse): HourForecast[] {
  const { hourly } = forecast;
  return hourly.time.map((time, index) => ({
    time,
    temperature: hourly.temperature_2m[index] ?? 0,
    weatherCode: hourly.weather_code[index] ?? 0,
    isDay: hourly.is_day[index] !== 0,
    rainChance: hourly.precipitation_probability[index] ?? 0,
  }));
}

export function toDailyForecast(forecast: ForecastResponse): DayForecast[] {
  const { daily } = forecast;
  return daily.time.map((date, index) => ({
    date,
    weatherCode: daily.weather_code[index] ?? 0,
    high: daily.temperature_2m_max[index] ?? 0,
    low: daily.temperature_2m_min[index] ?? 0,
    rainChance: daily.precipitation_probability_max[index] ?? 0,
  }));
}

/** "Quebec, Canada" — the region line shown under a city name. */
export function cityRegion(city: Pick<City, "admin1" | "country">): string {
  return [city.admin1, city.country].filter(Boolean).join(", ");
}
