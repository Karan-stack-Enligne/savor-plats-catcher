import WaterDropIcon from "@mui/icons-material/WaterDrop";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import type { DayForecast } from "@/api/openMeteo";
import { WeatherIcon } from "@/components/WeatherIcon";
import { formatTemperature, formatWeekday } from "@/lib/format";
import { describeWeather } from "@/lib/weatherCodes";

interface DailyForecastListProps {
  /** Seven days, today first. */
  days: DayForecast[];
}

/**
 * 7-day forecast. The coloured bar shows where each day's low–high range sits
 * between the coldest and warmest temperatures of the whole week.
 */
export function DailyForecastList({ days }: DailyForecastListProps) {
  const weekLow = Math.min(...days.map((day) => day.low));
  const weekHigh = Math.max(...days.map((day) => day.high));
  const weekRange = Math.max(weekHigh - weekLow, 1);

  return (
    <Card>
      <List disablePadding aria-label="7-day forecast">
        {days.map((day, index) => {
          const { label } = describeWeather(day.weatherCode);
          const barStart = ((day.low - weekLow) / weekRange) * 100;
          const barWidth = Math.max(((day.high - day.low) / weekRange) * 100, 6);

          return (
            <ListItem
              key={day.date}
              divider={index < days.length - 1}
              sx={{
                display: "grid",
                gridTemplateColumns: "44px 24px minmax(0, 1fr) 34px 52px 34px",
                alignItems: "center",
                columnGap: 1,
                minHeight: 60,
                px: 2,
              }}
            >
              <Typography sx={{ fontWeight: 600 }}>
                {index === 0 ? "Today" : formatWeekday(day.date)}
              </Typography>
              <WeatherIcon code={day.weatherCode} sx={{ color: "primary.main" }} />
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="body2" sx={{ lineHeight: 1.25 }}>
                  {label}
                </Typography>
                {day.rainChance >= 10 ? (
                  <Stack
                    direction="row"
                    sx={{ alignItems: "center", gap: 0.25, color: "text.secondary" }}
                  >
                    <WaterDropIcon aria-hidden sx={{ fontSize: 12 }} />
                    <Typography
                      variant="caption"
                      aria-label={`${day.rainChance}% chance of precipitation`}
                    >
                      {day.rainChance}%
                    </Typography>
                  </Stack>
                ) : null}
              </Box>
              <Typography
                color="text.secondary"
                sx={{ textAlign: "right" }}
                aria-label={`Low ${formatTemperature(day.low)}`}
              >
                {formatTemperature(day.low)}
              </Typography>
              <Box
                aria-hidden
                sx={{
                  position: "relative",
                  height: 6,
                  borderRadius: "999px",
                  bgcolor: "action.hover",
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: `${Math.min(barStart, 100 - barWidth)}%`,
                    width: `${barWidth}%`,
                    borderRadius: "999px",
                    backgroundImage:
                      "linear-gradient(90deg, var(--mui-palette-primary-main), var(--mui-palette-secondary-main))",
                  }}
                />
              </Box>
              <Typography
                sx={{ fontWeight: 700, textAlign: "right" }}
                aria-label={`High ${formatTemperature(day.high)}`}
              >
                {formatTemperature(day.high)}
              </Typography>
            </ListItem>
          );
        })}
      </List>
    </Card>
  );
}
