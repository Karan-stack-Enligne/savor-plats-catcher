import CloudOffIcon from "@mui/icons-material/CloudOff";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Container from "@mui/material/Container";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { citySearchUrl } from "@/api/openMeteo";
import type { CitySearchResponse } from "@/api/openMeteo";
import { CityResultList } from "@/components/CityResultList";
import { ChipLink } from "@/components/links";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SearchForm } from "@/components/SearchForm";
import { StateMessage } from "@/components/StateMessage";
import { useSavedCities } from "@/context/SavedCitiesContext";
import { useFetch } from "@/hooks/useFetch";

const SUGGESTED_CITIES = ["Montreal", "Vancouver", "Paris", "Tokyo", "Nairobi", "Lima"];

export const Route = createFileRoute("/")({
  // The search text lives in the URL (/?q=Montreal), so results survive a reload and "back".
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q.trim() !== "" ? { q: q.trim() } : {};
  },
  head: () => ({
    meta: [
      { title: "Nimbus — Search a city's weather" },
      {
        name: "description",
        content: "Search any city in the world and open its current weather and 7-day forecast.",
      },
      { property: "og:title", content: "Nimbus — Search a city's weather" },
      {
        property: "og:description",
        content: "Search any city in the world and open its current weather and 7-day forecast.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchScreen,
});

function SearchScreen() {
  const { q } = Route.useSearch();
  const navigate = useNavigate();

  return (
    <>
      <ScreenHeader title="Nimbus" />
      <Container maxWidth="sm" component="main" sx={{ py: 3 }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h2">Find a forecast</Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              Search a city to see its weather now and for the next 7 days.
            </Typography>
          </Box>

          {/* `key` resets the field when the search in the URL changes (e.g. a suggestion chip). */}
          <SearchForm
            key={q ?? ""}
            initialQuery={q ?? ""}
            onSearch={(query) => void navigate({ to: "/", search: { q: query } })}
          />

          {q ? <SearchResults query={q} /> : <Suggestions />}
        </Stack>
      </Container>
    </>
  );
}

function Suggestions() {
  return (
    <Stack spacing={1.5} component="section" aria-labelledby="suggestions-title">
      <Typography variant="overline" color="text.secondary" id="suggestions-title" component="h2">
        Popular searches
      </Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
        {SUGGESTED_CITIES.map((city) => (
          <ChipLink
            key={city}
            to="/"
            search={{ q: city }}
            label={city}
            variant="outlined"
            sx={{ height: 44, borderRadius: 22, px: 1, fontSize: "0.9375rem" }}
          />
        ))}
      </Box>
      <StateMessage
        icon={<TravelExploreIcon />}
        title="Where to?"
        description="Type a city name above, or pick one of the popular searches."
      />
    </Stack>
  );
}

function SearchResults({ query }: { query: string }) {
  const { state, retry } = useFetch<CitySearchResponse>(citySearchUrl(query));
  const { isSaved } = useSavedCities();

  if (state.status === "idle" || state.status === "loading") {
    return (
      <Card aria-busy="true" aria-label="Searching cities">
        {[0, 1, 2, 3].map((row) => (
          <Stack key={row} direction="row" spacing={2} sx={{ alignItems: "center", p: 2 }}>
            <Skeleton variant="circular" width={40} height={40} />
            <Box sx={{ flexGrow: 1 }}>
              <Skeleton width="50%" />
              <Skeleton width="70%" />
            </Box>
          </Stack>
        ))}
      </Card>
    );
  }

  if (state.status === "error") {
    return (
      <StateMessage
        tone="error"
        icon={<CloudOffIcon />}
        title="Search didn't work"
        description={state.message}
        action={
          <Button variant="contained" onClick={retry}>
            Try again
          </Button>
        }
      />
    );
  }

  const cities = state.data.results ?? [];

  if (cities.length === 0) {
    return (
      <StateMessage
        icon={<SearchOffIcon />}
        title="No results"
        description={`No city matches “${query}”. Check the spelling or try a bigger city nearby.`}
      />
    );
  }

  return (
    <Stack spacing={1.5} component="section" aria-labelledby="results-title">
      <Typography variant="overline" color="text.secondary" id="results-title" component="h2">
        {cities.length} {cities.length === 1 ? "result" : "results"} for “{query}”
      </Typography>
      <CityResultList cities={cities} isSaved={isSaved} />
    </Stack>
  );
}
