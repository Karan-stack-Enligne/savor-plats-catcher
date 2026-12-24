/**
 * Open-Meteo describes the sky with a WMO weather code (0 = clear, 95 = thunderstorm…).
 * This file turns a code into a label, an icon family and the colours of the hero card.
 */

export type WeatherKind =
  "clear" | "partly-cloudy" | "cloudy" | "fog" | "drizzle" | "rain" | "snow" | "storm";

export interface WeatherDescription {
  label: string;
  kind: WeatherKind;
}

const DESCRIPTIONS: Record<number, WeatherDescription> = {
  0: { label: "Clear sky", kind: "clear" },
  1: { label: "Mostly clear", kind: "clear" },
  2: { label: "Partly cloudy", kind: "partly-cloudy" },
  3: { label: "Overcast", kind: "cloudy" },
  45: { label: "Fog", kind: "fog" },
  48: { label: "Freezing fog", kind: "fog" },
  51: { label: "Light drizzle", kind: "drizzle" },
  53: { label: "Drizzle", kind: "drizzle" },
  55: { label: "Heavy drizzle", kind: "drizzle" },
  56: { label: "Freezing drizzle", kind: "drizzle" },
  57: { label: "Freezing drizzle", kind: "drizzle" },
  61: { label: "Light rain", kind: "rain" },
  63: { label: "Rain", kind: "rain" },
  65: { label: "Heavy rain", kind: "rain" },
  66: { label: "Freezing rain", kind: "rain" },
  67: { label: "Freezing rain", kind: "rain" },
  71: { label: "Light snow", kind: "snow" },
  73: { label: "Snow", kind: "snow" },
  75: { label: "Heavy snow", kind: "snow" },
  77: { label: "Snow grains", kind: "snow" },
  80: { label: "Light showers", kind: "rain" },
  81: { label: "Showers", kind: "rain" },
  82: { label: "Heavy showers", kind: "rain" },
  85: { label: "Snow showers", kind: "snow" },
  86: { label: "Heavy snow showers", kind: "snow" },
  95: { label: "Thunderstorm", kind: "storm" },
  96: { label: "Thunderstorm with hail", kind: "storm" },
  99: { label: "Thunderstorm with hail", kind: "storm" },
};

export function describeWeather(code: number): WeatherDescription {
  return DESCRIPTIONS[code] ?? { label: "Unknown conditions", kind: "cloudy" };
}

const DAY_GRADIENTS: Record<WeatherKind, string> = {
  clear: "linear-gradient(160deg, #1E63E9 0%, #3F8CFF 55%, #F2A54A 130%)",
  "partly-cloudy": "linear-gradient(160deg, #2A62D8 0%, #5B93E6 60%, #9DB8DE 120%)",
  cloudy: "linear-gradient(160deg, #46546E 0%, #6F7F9B 100%)",
  fog: "linear-gradient(160deg, #525C6E 0%, #808A9B 100%)",
  drizzle: "linear-gradient(160deg, #33486E 0%, #4F74A8 100%)",
  rain: "linear-gradient(160deg, #24365C 0%, #3A66A6 100%)",
  snow: "linear-gradient(160deg, #3F5F8A 0%, #7B9CC4 100%)",
  storm: "linear-gradient(160deg, #1B2233 0%, #45506B 100%)",
};

const NIGHT_GRADIENT = "linear-gradient(160deg, #0E1538 0%, #2A2A6B 70%, #4A3C86 130%)";
const NIGHT_BAD_WEATHER_GRADIENT = "linear-gradient(160deg, #0D1324 0%, #2B3554 100%)";

/** Background of the big "current weather" card: it follows the sky. */
export function heroGradient(kind: WeatherKind, isDay: boolean): string {
  if (isDay) return DAY_GRADIENTS[kind];
  return kind === "clear" || kind === "partly-cloudy" ? NIGHT_GRADIENT : NIGHT_BAD_WEATHER_GRADIENT;
}
