import { createFileRoute } from "@tanstack/react-router";
import Favorite from "@mui/icons-material/Favorite";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import {
  Box,
  Button,
  Card,
  Chip,
  Container,
  Divider,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import { ingredientsFor, mealUrl, recipeHead, type MealResponse } from "@/api/recipes";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useFetch } from "@/hooks/useFetch";
import { useRecipes } from "@/context/RecipesContext";
import { StateMessage } from "@/components/StateMessage";
export const Route = createFileRoute("/recipe/$recipeId")({
  head: () =>
    recipeHead(
      "Recipe",
      "Ingredients and step-by-step cooking instructions for your next favourite meal.",
    ),
  component: RecipeDetail,
});
function RecipeDetail() {
  const { recipeId } = Route.useParams();
  const { state, retry } = useFetch<MealResponse>(mealUrl(recipeId));
  const { isSaved, toggle, ready } = useRecipes();
  const meal = state.status === "success" ? state.data.meals?.[0] : null;
  return (
    <>
      <ScreenHeader title="Savor" showBack />
      <Container component="main" maxWidth="lg" sx={{ py: 4 }}>
        {state.status === "error" ? (
          <StateMessage
            icon={<FavoriteBorder />}
            title="Recipe couldn’t be loaded"
            description={state.message}
            action={<Button onClick={retry}>Try again</Button>}
          />
        ) : state.status !== "success" ? (
          <Skeleton aria-label="Loading recipe" variant="rounded" height={500} />
        ) : !meal ? (
          <StateMessage
            icon={<FavoriteBorder />}
            title="Recipe not found"
            description="Go back and try another delicious discovery."
          />
        ) : (
          <>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 5,
                alignItems: "center",
              }}
            >
              <Box
                component="img"
                src={meal.strMealThumb}
                alt={meal.strMeal}
                width={600}
                height={600}
                fetchPriority="high"
                sx={{
                  width: "100%",
                  height: "auto",
                  aspectRatio: "1",
                  objectFit: "cover",
                  borderRadius: 4,
                }}
              />
              <Stack spacing={3}>
                <Stack direction="row" sx={{ gap: 1 }}>
                  {meal.strCategory && (
                    <Chip label={meal.strCategory} color="primary" variant="outlined" />
                  )}
                  {meal.strArea && <Chip label={meal.strArea} variant="outlined" />}
                </Stack>
                <Typography variant="h1" sx={{ fontSize: { xs: 40, md: 54 }, lineHeight: 1.1 }}>
                  {meal.strMeal}
                </Typography>
                <Typography color="text.secondary">
                  Good ingredients. A little love. Something delicious.
                </Typography>
                <Button
                  disabled={!ready}
                  variant={isSaved(meal.idMeal) ? "outlined" : "contained"}
                  startIcon={isSaved(meal.idMeal) ? <Favorite /> : <FavoriteBorder />}
                  onClick={() => toggle(meal)}
                  aria-pressed={isSaved(meal.idMeal)}
                  sx={{ alignSelf: "start" }}
                >
                  {isSaved(meal.idMeal) ? "Saved to favourites" : "Save recipe"}
                </Button>
                <Typography variant="caption" color="text.secondary">
                  Recipes are provided by TheMealDB. Check ingredients for allergens.
                </Typography>
              </Stack>
            </Box>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 2fr" },
                gap: 5,
                mt: 5,
                alignItems: "start",
              }}
            >
              <Card sx={{ p: 3 }}>
                <Typography variant="h2" sx={{ mb: 2 }}>
                  Ingredients
                </Typography>
                {ingredientsFor(meal).map((item, i) => (
                  <Box key={`${item.name}-${i}`}>
                    <Stack
                      direction="row"
                      sx={{ justifyContent: "space-between", gap: 2, py: 1.5 }}
                    >
                      <Typography>{item.name}</Typography>
                      <Typography color="text.secondary" sx={{ textAlign: "right" }}>
                        {item.measure}
                      </Typography>
                    </Stack>
                    <Divider />
                  </Box>
                ))}
              </Card>
              <Box>
                <Typography variant="h2" sx={{ mb: 3 }}>
                  Let’s get cooking
                </Typography>
                {(meal.strInstructions ?? "")
                  .split(/\r?\n/)
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((step, i) => (
                    <Stack direction="row" key={i} sx={{ gap: 2, mb: 3 }}>
                      <Box
                        sx={{
                          flexShrink: 0,
                          width: 30,
                          height: 30,
                          borderRadius: "50%",
                          bgcolor: "action.selected",
                          color: "primary.main",
                          textAlign: "center",
                          lineHeight: "30px",
                          fontWeight: 700,
                        }}
                      >
                        {i + 1}
                      </Box>
                      <Typography sx={{ lineHeight: 1.8 }}>{step}</Typography>
                    </Stack>
                  ))}
              </Box>
            </Box>
          </>
        )}
      </Container>
    </>
  );
}
