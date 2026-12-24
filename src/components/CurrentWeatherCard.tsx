import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import type { CurrentWeather } from "@/api/openMeteo";
import { WeatherIcon } from "@/components/WeatherIcon";
import { formatTemperature } from "@/lib/format";
import { describeWeather, heroGradient } from "@/lib/weatherCodes";

interface CurrentWeatherCardProps {
  cityName: string;
  /** "Quebec, Canada" */
  region: string;
  current: CurrentWeather;
  /** Today's high and low, shown under the big temperature. */
  high: number;
  low: number;
}

/** The big card at the top of the detail screen. Its colours follow the sky. */
export function CurrentWeatherCard({
  cityName,
  region,
  current,
  high,
  low,
}: CurrentWeatherCardProps) {
  const isDay = current.is_day !== 0;
  const { label, kind } = describeWeather(current.weather_code);

  return (
    <Box
      component="section"
      aria-label={`Current weather in ${cityName}`}
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "28px",
        p: 3,
        color: "#FFFFFF",
        backgroundImage: heroGradient(kind, isDay),
        boxShadow: "0 18px 40px -22px rgba(20, 45, 110, 0.75)",
      }}
    >
      <WeatherIcon
        code={current.weather_code}
        isDay={isDay}
        sx={{ position: "absolute", right: -28, top: -24, fontSize: 190, opacity: 0.16 }}
      />
      <Stack sx={{ position: "relative" }}>
        <Typography variant="h2" sx={{ overflowWrap: "anywhere" }}>
          {cityName}
        </Typography>
        {region ? (
          <Typography sx={{ opacity: 0.85 }} noWrap>
            {region}
          </Typography>
        ) : null}

        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mt: 3 }}>
          <Typography variant="h1" component="p">
            {formatTemperature(current.temperature_2m)}
          </Typography>
          <WeatherIcon code={current.weather_code} isDay={isDay} sx={{ fontSize: 52 }} />
        </Stack>

        <Typography variant="h3" component="p" sx={{ mt: 1.5 }}>
          {label}
        </Typography>
        <Typography sx={{ opacity: 0.85, mt: 0.5 }}>
          Feels like {formatTemperature(current.apparent_temperature)} · High{" "}
          {formatTemperature(high)} · Low {formatTemperature(low)}
        </Typography>
      </Stack>
    </Box>
  );
}
