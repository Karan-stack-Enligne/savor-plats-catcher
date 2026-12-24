import WaterDropIcon from "@mui/icons-material/WaterDrop";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import type { HourForecast } from "@/api/openMeteo";
import { WeatherIcon } from "@/components/WeatherIcon";
import { formatHour, formatTemperature } from "@/lib/format";
import { describeWeather } from "@/lib/weatherCodes";

interface HourlyStripProps {
  /** The next 24 hours, starting with the current hour. */
  hours: HourForecast[];
}

/** Next 24 hours. Only this strip scrolls sideways, never the page. */
export function HourlyStrip({ hours }: HourlyStripProps) {
  return (
    <Card>
      <Box
        component="ul"
        tabIndex={0}
        aria-label="Hourly forecast, scroll sideways for more"
        sx={{
          display: "flex",
          gap: 0.5,
          m: 0,
          p: 1.5,
          listStyle: "none",
          overflowX: "auto",
          scrollSnapType: "x proximity",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {hours.map((hour, index) => (
          <Stack
            component="li"
            key={hour.time}
            spacing={0.75}
            sx={{
              alignItems: "center",
              flex: "0 0 62px",
              py: 1,
              borderRadius: "14px",
              scrollSnapAlign: "start",
              bgcolor: index === 0 ? "action.selected" : "transparent",
            }}
          >
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
              {index === 0 ? "Now" : formatHour(hour.time)}
            </Typography>
            <WeatherIcon
              code={hour.weatherCode}
              isDay={hour.isDay}
              titleAccess={describeWeather(hour.weatherCode).label}
              aria-hidden={false}
              sx={{ color: "primary.main" }}
            />
            <Typography sx={{ fontWeight: 700 }}>{formatTemperature(hour.temperature)}</Typography>
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                gap: 0.25,
                color: "text.secondary",
                visibility: hour.rainChance >= 10 ? "visible" : "hidden",
              }}
            >
              <WaterDropIcon aria-hidden sx={{ fontSize: 12 }} />
              <Typography
                variant="caption"
                aria-label={`${hour.rainChance}% chance of precipitation`}
              >
                {hour.rainChance}%
              </Typography>
            </Stack>
          </Stack>
        ))}
      </Box>
    </Card>
  );
}
