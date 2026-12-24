/**
 * Formatting helpers. Open-Meteo sends times already in the city's own time zone
 * ("2026-12-24T07:32"), so the text is read directly instead of going through
 * Date, which would convert it to the phone's time zone.
 */

/** 13.4 -> "13°". Avoids showing "-0°". */
export function formatTemperature(value: number): string {
  const rounded = Math.round(value);
  return `${rounded === 0 ? 0 : rounded}°`;
}

function to12Hour(hour: number): { hour: number; period: "AM" | "PM" } {
  return { hour: hour % 12 === 0 ? 12 : hour % 12, period: hour < 12 ? "AM" : "PM" };
}

/** "2026-12-24T15:00" -> "3 PM" */
export function formatHour(isoTime: string): string {
  const { hour, period } = to12Hour(Number(isoTime.slice(11, 13)));
  return `${hour} ${period}`;
}

/** "2026-12-24T07:32" -> "7:32 AM" */
export function formatClock(isoTime: string): string {
  const { hour, period } = to12Hour(Number(isoTime.slice(11, 13)));
  return `${hour}:${isoTime.slice(14, 16)} ${period}`;
}

/** "2026-12-25" -> "Fri" */
export function formatWeekday(isoDate: string): string {
  const date = new Date(`${isoDate}T12:00:00Z`);
  return new Intl.DateTimeFormat("en", { weekday: "short", timeZone: "UTC" }).format(date);
}

const COMPASS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"] as const;

/** 163 -> "S" */
export function formatWindDirection(degrees: number): string {
  return COMPASS[Math.round(degrees / 45) % 8] ?? "N";
}

export function describeUvIndex(uv: number): string {
  if (uv < 3) return "Low";
  if (uv < 6) return "Moderate";
  if (uv < 8) return "High";
  if (uv < 11) return "Very high";
  return "Extreme";
}

export function describeHumidity(percent: number): string {
  if (percent < 30) return "Dry air";
  if (percent < 60) return "Comfortable";
  return "Humid";
}
