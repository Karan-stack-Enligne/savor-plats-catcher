import AirIcon from "@mui/icons-material/Air";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import CloudOffIcon from "@mui/icons-material/CloudOff";
import LightModeIcon from "@mui/icons-material/LightMode";
import OpacityIcon from "@mui/icons-material/Opacity";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import UmbrellaIcon from "@mui/icons-material/Umbrella";
import WbTwilightIcon from "@mui/icons-material/WbTwilight";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Skeleton from "@mui/material/Skeleton";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import {
  cityByIdUrl,
  cityRegion,
  forecastUrl,
  toDailyForecast,
  toHourlyForecast,
} from "@/api/openMeteo";
import type { City, ForecastResponse } from "@/api/openMeteo";
import { CurrentWeatherCard } from "@/components/CurrentWeatherCard";
import { DailyForecastList } from "@/components/DailyForecastList";
import { HourlyStrip } from "@/components/HourlyStrip";
import { ButtonLink } from "@/components/links";
import { ScreenHeader } from "@/components/ScreenHeader";
import { StateMessage } from "@/components/StateMessage";
import { WeatherStatGrid } from "@/components/WeatherStatGrid";
import type { WeatherStat } from "@/components/WeatherStatGrid";
import { useSavedCities } from "@/context/SavedCitiesContext";
import { useSettings } from "@/context/SettingsContext";
import { useFetch } from "@/hooks/useFetch";
import { describeHumidity, describeUvIndex, formatClock, formatWindDirection } from "@/lib/format";

export const Route = createFileRoute("/city/$cityId")({
  head: () => ({
    meta: [
      { title: "City forecast — Nimbus" },
      {
        name: "description",
        content: "Current weather, the next 24 hours and a 7-day forecast for this city.",
      },
      { property: "og:title", content: "City forecast — Nimbus" },
      {
        property: "og:description",
        content: "Current weather, the next 24 hours and a 7-day forecast for this city.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CityScreen,
});

function CityScreen() {
  // The city's id comes from the URL: /city/6077243
  const { cityId } = Route.useParams();
  const { units } = useSettings();
  const { isSaved, saveCity, removeCity } = useSavedCities();
  const [notice, setNotice] = useState<string | null>(null);

  // Two requests in a row: first the city (name and coordinates), then its forecast.
  const cityRequest = useFetch<City>(cityByIdUrl(cityId));
  const city = cityRequest.state.status === "success" ? cityRequest.state.data : null;
  const forecastRequest = useFetch<ForecastResponse>(city ? forecastUrl(city, units) : null);

  useEffect(() => {
    if (city) document.title = `${city.name} forecast — Nimbus`;
  }, [city]);

  const saved = city ? isSaved(city.id) : false;

  function toggleSaved() {
    if (!city) return;
    if (saved) {
      removeCity(city.id);
      setNotice(`${city.name} removed from saved cities`);
    } else {
      saveCity(city);
      setNotice(`${city.name} saved`);
    }
  }

  return (
    <>
      <ScreenHeader
        title={city ? city.name : "Forecast"}
        showBack
        action={
          city ? (
            <IconButton
              onClick={toggleSaved}
              color={saved ? "primary" : "inherit"}
              aria-pressed={saved}
              aria-label={saved ? `Remove ${city.name} from saved cities` : `Save ${city.name}`}
            >
              {saved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
            </IconButton>
          ) : null
        }
      />
      <Container maxWidth="sm" component="main" sx={{ py: 2.5 }}>
        <CityContent city={city} cityRequest={cityRequest} forecastRequest={forecastRequest} />
      </Container>
      <Snackbar
        open={notice !== null}
        autoHideDuration={2500}
        onClose={() => setNotice(null)}
        message={notice}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        sx={{ bottom: { xs: "calc(80px + env(safe-area-inset-bottom))" } }}
      />
    </>
  );
}

interface CityContentProps {
  city: City | null;
  cityRequest: ReturnType<typeof useFetch<City>>;
  forecastRequest: ReturnType<typeof useFetch<ForecastResponse>>;
}

function CityContent({ city, cityRequest, forecastRequest }: CityContentProps) {
  const { windUnit } = useSettings();

  if (cityRequest.state.status === "error") {
    // Open-Meteo answers 400 or 404 when the id in the URL is not a real city.
    const status = cityRequest.state.httpStatus;
    if (status === 400 || status === 404) {
      return (
        <StateMessage
          icon={<SearchOffIcon />}
          title="City not found"
          description="This link doesn't match any city. Search for it by name instead."
          action={
            <ButtonLink to="/" variant="contained">
              Search a city
            </ButtonLink>
          }
        />
      );
    }
    return (
      <StateMessage
        tone="error"
        icon={<CloudOffIcon />}
        title="Couldn't load this city"
        description={cityRequest.state.message}
        action={
          <Button variant="contained" onClick={cityRequest.retry}>
            Try again
          </Button>
        }
      />
    );
  }

  if (forecastRequest.state.status === "error") {
    return (
      <StateMessage
        tone="error"
        icon={<CloudOffIcon />}
        title="Couldn't load the forecast"
        description={forecastRequest.state.message}
        action={
          <Button variant="contained" onClick={forecastRequest.retry}>
            Try again
          </Button>
        }
      />
    );
  }

  if (!city || forecastRequest.state.status !== "success") {
    return <ForecastSkeleton />;
  }

  const forecast = forecastRequest.state.data;
  const hours = toHourlyForecast(forecast);
  const days = toDailyForecast(forecast);
  const today = days[0];

  if (!today) {
    return (
      <StateMessage
        icon={<CloudOffIcon />}
        title="No forecast available"
        description="The weather service has no forecast for this place right now."
      />
    );
  }

  const { current, daily } = forecast;
  const uvIndex = daily.uv_index_max[0];
  const sunrise = daily.sunrise[0];
  const sunset = daily.sunset[0];

  const stats: WeatherStat[] = [
    {
      label: "Wind",
      value: `${Math.round(current.wind_speed_10m)} ${windUnit}`,
      hint: `From the ${formatWindDirection(current.wind_direction_10m)}`,
      icon: <AirIcon aria-hidden />,
    },
    {
      label: "Humidity",
      value: `${Math.round(current.relative_humidity_2m)}%`,
      hint: describeHumidity(current.relative_humidity_2m),
      icon: <OpacityIcon aria-hidden />,
    },
    {
      label: "Precipitation",
      value: `${today.rainChance}%`,
      hint: "Chance today",
      icon: <UmbrellaIcon aria-hidden />,
    },
    {
      label: "UV index",
      value: uvIndex == null ? "–" : String(Math.round(uvIndex)),
      ...(uvIndex == null ? {} : { hint: describeUvIndex(uvIndex) }),
      icon: <LightModeIcon aria-hidden />,
    },
    {
      label: "Sunrise",
      value: sunrise ? formatClock(sunrise) : "–",
      hint: "Local time",
      icon: <WbTwilightIcon aria-hidden />,
    },
    {
      label: "Sunset",
      value: sunset ? formatClock(sunset) : "–",
      hint: "Local time",
      icon: <WbTwilightIcon aria-hidden />,
    },
  ];

  return (
    <Stack spacing={3}>
      <CurrentWeatherCard
        cityName={city.name}
        region={cityRegion(city)}
        current={current}
        high={today.high}
        low={today.low}
      />

      <Stack spacing={1.5} component="section" aria-labelledby="hourly-title">
        <Typography variant="overline" color="text.secondary" id="hourly-title" component="h2">
          Next 24 hours
        </Typography>
        <HourlyStrip hours={hours} />
      </Stack>

      <Stack spacing={1.5} component="section" aria-labelledby="details-title">
        <Typography variant="overline" color="text.secondary" id="details-title" component="h2">
          Today's details
        </Typography>
        <WeatherStatGrid stats={stats} />
      </Stack>

      <Stack spacing={1.5} component="section" aria-labelledby="daily-title">
        <Typography variant="overline" color="text.secondary" id="daily-title" component="h2">
          7-day forecast
        </Typography>
        <DailyForecastList days={days} />
      </Stack>

      <Typography variant="caption" color="text.secondary" sx={{ textAlign: "center" }}>
        Times are shown in {city.name}'s local time. Data by Open-Meteo.
      </Typography>
    </Stack>
  );
}

function ForecastSkeleton() {
  return (
    <Stack spacing={3} aria-busy="true" aria-label="Loading forecast">
      <Skeleton variant="rounded" height={252} sx={{ borderRadius: "28px" }} />
      <Skeleton variant="rounded" height={128} sx={{ borderRadius: "20px" }} />
      <Stack direction="row" spacing={1.5}>
        <Skeleton variant="rounded" height={104} sx={{ flex: 1, borderRadius: "20px" }} />
        <Skeleton variant="rounded" height={104} sx={{ flex: 1, borderRadius: "20px" }} />
      </Stack>
      <Skeleton variant="rounded" height={300} sx={{ borderRadius: "20px" }} />
    </Stack>
  );
}
