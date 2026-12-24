import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import IconButton from "@mui/material/IconButton";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { cityRegion } from "@/api/openMeteo";
import type { CurrentOnlyResponse } from "@/api/openMeteo";
import { CardActionAreaLink } from "@/components/links";
import { WeatherIcon } from "@/components/WeatherIcon";
import type { SavedCity } from "@/context/SavedCitiesContext";
import { formatTemperature } from "@/lib/format";
import { describeWeather } from "@/lib/weatherCodes";

interface SavedCityCardProps {
  city: SavedCity;
  /** Current conditions; undefined while loading or when they could not be loaded. */
  weather: CurrentOnlyResponse["current"] | undefined;
  loading: boolean;
  onRemove: (city: SavedCity) => void;
}

/** One saved city: tap the card to open its forecast, tap the bin to remove it. */
export function SavedCityCard({ city, weather, loading, onRemove }: SavedCityCardProps) {
  return (
    <Card component="li" sx={{ display: "flex", alignItems: "stretch" }}>
      <CardActionAreaLink
        to="/city/$cityId"
        params={{ cityId: String(city.id) }}
        sx={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) auto",
          alignItems: "center",
          gap: 1.5,
          p: 2,
          minHeight: 84,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h3" component="h2" noWrap>
            {city.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap>
            {cityRegion(city) || "Region unknown"}
          </Typography>
          {loading ? (
            <Skeleton width={90} sx={{ mt: 0.5 }} />
          ) : (
            <Typography variant="body2" sx={{ mt: 0.5 }} noWrap>
              {weather ? describeWeather(weather.weather_code).label : "Weather unavailable"}
            </Typography>
          )}
        </Box>
        {loading ? (
          <Skeleton variant="rounded" width={72} height={40} />
        ) : weather ? (
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <WeatherIcon
              code={weather.weather_code}
              isDay={weather.is_day !== 0}
              sx={{ color: "primary.main", fontSize: 28 }}
            />
            <Typography variant="h2" component="p">
              {formatTemperature(weather.temperature_2m)}
            </Typography>
          </Stack>
        ) : (
          <Typography variant="h2" component="p" color="text.secondary">
            –
          </Typography>
        )}
      </CardActionAreaLink>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          borderLeft: 1,
          borderColor: "divider",
          px: 0.5,
        }}
      >
        <IconButton onClick={() => onRemove(city)} aria-label={`Remove ${city.name}`}>
          <DeleteOutlinedIcon />
        </IconButton>
      </Box>
    </Card>
  );
}
