import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Skeleton from "@mui/material/Skeleton";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { currentWeatherUrl } from "@/api/openMeteo";
import type { CurrentOnlyResponse } from "@/api/openMeteo";
import { ButtonLink } from "@/components/links";
import { SavedCityCard } from "@/components/SavedCityCard";
import { ScreenHeader } from "@/components/ScreenHeader";
import { StateMessage } from "@/components/StateMessage";
import { useSavedCities } from "@/context/SavedCitiesContext";
import type { SavedCity } from "@/context/SavedCitiesContext";
import { useSettings } from "@/context/SettingsContext";
import { useFetch } from "@/hooks/useFetch";

type SortOrder = "recent" | "name" | "warmest";

const SORT_LABELS: Record<SortOrder, string> = {
  recent: "Recent",
  name: "A–Z",
  warmest: "Warmest",
};

function isSortOrder(value: unknown): value is SortOrder {
  return value === "recent" || value === "name" || value === "warmest";
}

export const Route = createFileRoute("/saved")({
  // The chosen order lives in the URL (/saved?sort=name).
  validateSearch: (search: Record<string, unknown>): { sort?: SortOrder } => {
    const sort = search["sort"];
    return isSortOrder(sort) && sort !== "recent" ? { sort } : {};
  },
  head: () => ({
    meta: [
      { title: "Saved cities — Nimbus" },
      {
        name: "description",
        content: "Your saved cities with their current weather, at a glance.",
      },
      { property: "og:title", content: "Saved cities — Nimbus" },
      {
        property: "og:description",
        content: "Your saved cities with their current weather, at a glance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SavedScreen,
});

function SavedScreen() {
  const { sort = "recent" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { cities, ready, removeCity } = useSavedCities();
  const { units } = useSettings();
  const [notice, setNotice] = useState<string | null>(null);

  // One request returns the current weather of every saved city, in the same order.
  const { state, retry } = useFetch<CurrentOnlyResponse | CurrentOnlyResponse[]>(
    cities.length > 0 ? currentWeatherUrl(cities, units) : null,
  );

  // The API answers with an object for one place and with an array for several.
  const weatherList =
    state.status === "success" ? (Array.isArray(state.data) ? state.data : [state.data]) : [];
  const rows = cities.map((city, index) => ({ city, weather: weatherList[index]?.current }));

  const sortedRows = [...rows].sort((a, b) => {
    if (sort === "name") return a.city.name.localeCompare(b.city.name);
    if (sort === "warmest") {
      return (b.weather?.temperature_2m ?? -Infinity) - (a.weather?.temperature_2m ?? -Infinity);
    }
    return b.city.savedAt - a.city.savedAt;
  });

  function handleRemove(city: SavedCity) {
    removeCity(city.id);
    setNotice(`${city.name} removed`);
  }

  return (
    <>
      <ScreenHeader title="Saved cities" />
      <Container maxWidth="sm" component="main" sx={{ py: 2.5 }}>
        {!ready ? (
          <Stack spacing={1.5} aria-busy="true" aria-label="Loading saved cities">
            <Skeleton variant="rounded" height={84} sx={{ borderRadius: "20px" }} />
            <Skeleton variant="rounded" height={84} sx={{ borderRadius: "20px" }} />
          </Stack>
        ) : cities.length === 0 ? (
          <StateMessage
            icon={<BookmarkBorderIcon />}
            title="No saved cities yet"
            description="Open a city's forecast and tap the bookmark to keep it here."
            action={
              <ButtonLink to="/" variant="contained">
                Search a city
              </ButtonLink>
            }
          />
        ) : (
          <Stack spacing={2}>
            <Stack
              direction="row"
              spacing={1.5}
              sx={{ alignItems: "center", justifyContent: "space-between" }}
            >
              <Typography variant="overline" color="text.secondary" id="sort-label">
                Sort by
              </Typography>
              <ToggleButtonGroup
                exclusive
                size="small"
                color="primary"
                value={sort}
                aria-labelledby="sort-label"
                onChange={(_event, next: unknown) => {
                  if (!isSortOrder(next)) return;
                  void navigate({
                    to: ".",
                    search: next === "recent" ? {} : { sort: next },
                    replace: true,
                  });
                }}
              >
                {(Object.keys(SORT_LABELS) as SortOrder[]).map((order) => (
                  <ToggleButton key={order} value={order} sx={{ px: 2 }}>
                    {SORT_LABELS[order]}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </Stack>

            {state.status === "error" ? (
              <Alert
                severity="error"
                action={
                  <Button color="inherit" size="small" onClick={retry} sx={{ minHeight: 40 }}>
                    Retry
                  </Button>
                }
              >
                Current weather couldn't be loaded. {state.message}
              </Alert>
            ) : null}

            <Box
              component="ul"
              sx={{ display: "grid", gap: 1.5, m: 0, p: 0, listStyle: "none" }}
              aria-label="Saved cities"
            >
              {sortedRows.map(({ city, weather }) => (
                <SavedCityCard
                  key={city.id}
                  city={city}
                  weather={weather}
                  loading={state.status === "loading" || state.status === "idle"}
                  onRemove={handleRemove}
                />
              ))}
            </Box>
          </Stack>
        )}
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
