import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import SearchIcon from "@mui/icons-material/Search";
import EastIcon from "@mui/icons-material/East";
import RestaurantMenu from "@mui/icons-material/RestaurantMenu";
import {
  Box,
  Button,
  Chip,
  Container,
  InputAdornment,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { mealsUrl, recipeHead, recipeQueryError, type MealResponse } from "@/api/recipes";
import { ScreenHeader } from "@/components/ScreenHeader";
import { RecipeCard } from "@/components/RecipeCard";
import { StateMessage } from "@/components/StateMessage";
import { useFetch } from "@/hooks/useFetch";
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { q?: string; category?: string } => ({
    ...(typeof search["q"] === "string" && search["q"].trim() ? { q: search["q"].trim() } : {}),
    ...(typeof search["category"] === "string" && search["category"]
      ? { category: search["category"] }
      : {}),
  }),
  head: () =>
    recipeHead(
      "A little inspiration. A delicious discovery.",
      "Find your next favourite dish. Browse recipes, discover ingredients, and save meals you love.",
    ),
  component: RecipeSearch,
});
const categories = ["All recipes", "Chicken", "Vegetarian", "Pasta", "Seafood", "Dessert"];
function RecipeSearch() {
  const { q = "", category = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState(q);
  const [error, setError] = useState<string | null>(null);
  const { state, retry } = useFetch<MealResponse>(mealsUrl(q, category));
  function submit(event: FormEvent) {
    event.preventDefault();
    const message = recipeQueryError(query);
    setError(message);
    if (!message) void navigate({ search: { q: query.trim() } });
  }
  return (
    <>
      <ScreenHeader title="Savor" />
      <Container
        maxWidth="lg"
        component="main"
        sx={{ py: { xs: 4, md: 6 }, px: { xs: 2.5, md: 4 } }}
      >
        <Box component="section" sx={{ textAlign: "center", maxWidth: 800, mx: "auto", mb: 5 }}>
          <Chip
            label="GOOD FOOD. GOOD MOOD."
            size="small"
            sx={{
              bgcolor: "action.selected",
              color: "primary.main",
              fontSize: 10,
              letterSpacing: 2,
              px: 1,
              mb: 2.5,
            }}
          />
          <Typography
            variant="h1"
            sx={{ fontSize: { xs: "2.8rem", md: "4rem" }, lineHeight: 1.12 }}
          >
            A little inspiration.
            <br />
            <Box component="span" sx={{ color: "primary.main", fontStyle: "italic" }}>
              A delicious discovery.
            </Box>
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 2, mb: 3.5, fontSize: 17 }}>
            Find your next favourite dish, one recipe at a time.
          </Typography>
          <Stack
            component="form"
            role="search"
            onSubmit={submit}
            direction="row"
            spacing={1}
            sx={{
              bgcolor: "background.paper",
              p: 1,
              borderRadius: 3,
              border: 1,
              borderColor: "divider",
              maxWidth: 650,
              mx: "auto",
            }}
          >
            <TextField
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setError(null);
              }}
              placeholder="What are you craving? Try chicken, pasta…"
              fullWidth
              aria-label="Dish name"
              error={!!error}
              slotProps={{
                htmlInput: { "aria-label": "Dish name", maxLength: 100 },
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ "& fieldset": { border: 0 }, "& input": { py: 1.5 } }}
            />
            <Button variant="contained" type="submit" sx={{ minWidth: { xs: 88, sm: 120 } }}>
              Search <EastIcon sx={{ ml: 1, fontSize: 18, display: { xs: "none", sm: "block" } }} />
            </Button>
          </Stack>
          {error && (
            <Typography role="alert" color="error" sx={{ mt: 1 }}>
              {error}
            </Typography>
          )}
          <Stack
            direction="row"
            sx={{ justifyContent: "center", flexWrap: "wrap", alignItems: "center", gap: 1, mt: 2 }}
          >
            <Typography variant="caption" color="text.secondary">
              A little nudge:
            </Typography>
            {["Chicken", "Pasta", "Salmon"].map((s) => (
              <Button
                key={s}
                size="small"
                onClick={() => {
                  setQuery(s);
                  void navigate({ search: { q: s } });
                }}
                sx={{ minHeight: 28, px: 1, color: "text.secondary", textDecoration: "underline" }}
              >
                {s}
              </Button>
            ))}
          </Stack>
        </Box>
        <Stack
          direction="row"
          sx={{ gap: 1, flexWrap: "wrap", pb: 3, borderBottom: 1, borderColor: "divider" }}
        >
          {categories.map((c) => (
            <Chip
              key={c}
              label={c}
              onClick={() => {
                setQuery("");
                void navigate({ search: c === "All recipes" ? {} : { category: c } });
              }}
              color={
                (!category && !q && c === "All recipes") || category === c ? "primary" : "default"
              }
              variant={
                (!category && !q && c === "All recipes") || category === c ? "filled" : "outlined"
              }
              sx={{ height: 38, px: 1, borderRadius: 2 }}
            />
          ))}
        </Stack>
        <Stack
          direction="row"
          sx={{ alignItems: "center", justifyContent: "space-between", mt: 3.5, mb: 2.5 }}
        >
          <Box>
            <Typography variant="h2">
              {q
                ? `Recipes for “${q}”`
                : category
                  ? `${category} recipes`
                  : "A taste of something new"}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
              {q || category
                ? "Your next favourite could be right here."
                : "Fresh inspiration for your everyday table."}
            </Typography>
          </Box>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: { xs: "none", sm: "block" } }}
          >
            {state.status === "success"
              ? `${state.data.meals?.length ?? 0} recipes to explore`
              : "Finding inspiration…"}
          </Typography>
        </Stack>
        {state.status === "error" ? (
          <StateMessage
            icon={<RestaurantMenu />}
            title="Recipes couldn’t be loaded"
            description={state.message}
            action={<Button onClick={retry}>Try again</Button>}
          />
        ) : state.status !== "success" ? (
          <Box
            aria-label="Loading recipes"
            aria-busy="true"
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
              gap: 3,
            }}
          >
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} variant="rounded" height={360} />
            ))}
          </Box>
        ) : !state.data.meals?.length ? (
          <StateMessage
            icon={<RestaurantMenu />}
            title="No recipes found"
            description="Try another dish name, like chicken, pasta, or soup."
          />
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
              gap: 3,
            }}
          >
            {state.data.meals.map((meal, i) => (
              <RecipeCard key={meal.idMeal} meal={meal} priority={i === 0} />
            ))}
          </Box>
        )}
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", mt: 6 }}>
          Made for the joy of cooking. Recipes by TheMealDB.
        </Typography>
      </Container>
    </>
  );
}
