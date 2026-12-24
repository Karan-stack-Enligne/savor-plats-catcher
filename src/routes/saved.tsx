import { createFileRoute } from "@tanstack/react-router";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import { Box, Container, Skeleton, Typography } from "@mui/material";
import { recipeHead } from "@/api/recipes";
import { RecipeCard } from "@/components/RecipeCard";
import { ScreenHeader } from "@/components/ScreenHeader";
import { StateMessage } from "@/components/StateMessage";
import { ButtonLink } from "@/components/links";
import { useRecipes } from "@/context/RecipesContext";
export const Route = createFileRoute("/saved")({
  head: () => recipeHead("Your favourites", "Keep the recipes you love in your own collection."),
  component: SavedRecipes,
});
function SavedRecipes() {
  const { meals, ready } = useRecipes();
  return (
    <>
      <ScreenHeader title="Savor" />
      <Container maxWidth="lg" component="main" sx={{ py: 5 }}>
        <Typography variant="overline" color="primary">
          YOUR PERSONAL COOKBOOK
        </Typography>
        <Typography variant="h1" sx={{ fontSize: 48, mt: 1 }}>
          Your favourites
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 2, mb: 4 }}>
          The dishes you love, all in one little collection.
        </Typography>
        {!ready ? (
          <Skeleton variant="rounded" height={300} />
        ) : !meals.length ? (
          <StateMessage
            icon={<FavoriteBorder />}
            title="Your cookbook starts here"
            description="Tap the heart on any recipe to save it for another day."
            action={
              <ButtonLink to="/" variant="contained">
                Find a recipe
              </ButtonLink>
            }
          />
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
              gap: 3,
            }}
          >
            {meals.map((meal, i) => (
              <RecipeCard key={meal.idMeal} meal={meal} priority={i === 0} />
            ))}
          </Box>
        )}
      </Container>
    </>
  );
}
