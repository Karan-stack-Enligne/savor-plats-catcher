import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Favorite from "@mui/icons-material/Favorite";
import ArrowForward from "@mui/icons-material/ArrowForward";
import { Box, Card, IconButton, Stack, Typography } from "@mui/material";
import { CardActionAreaLink } from "@/components/links";
import { useRecipes } from "@/context/RecipesContext";
import type { Meal } from "@/api/recipes";
export function RecipeCard({ meal, priority = false }: { meal: Meal; priority?: boolean }) {
  const { isSaved, toggle, ready } = useRecipes();
  const saved = isSaved(meal.idMeal);
  return (
    <Card
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 3,
        transition: "transform .2s",
        "&:hover": { transform: "translateY(-4px)" },
      }}
    >
      <CardActionAreaLink
        to="/recipe/$recipeId"
        params={{ recipeId: meal.idMeal }}
        aria-label={`View ${meal.strMeal}`}
      >
        <Box
          component="img"
          src={meal.strMealThumb}
          alt={meal.strMeal}
          width={480}
          height={360}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          sx={{
            width: "100%",
            height: "auto",
            aspectRatio: "4/3",
            objectFit: "cover",
            display: "block",
          }}
        />
        <Box sx={{ p: 2.5 }}>
          <Typography variant="overline" color="primary">
            {meal.strCategory || "Recipe"}
            {meal.strArea ? ` · ${meal.strArea}` : ""}
          </Typography>
          <Typography variant="h3" sx={{ mt: 0.5, minHeight: 54 }}>
            {meal.strMeal}
          </Typography>
          <Stack
            direction="row"
            sx={{ justifyContent: "space-between", alignItems: "center", mt: 2 }}
          >
            <Typography variant="body2" color="text.secondary">
              Let’s get cooking
            </Typography>
            <ArrowForward fontSize="small" color="primary" />
          </Stack>
        </Box>
      </CardActionAreaLink>
      <IconButton
        disabled={!ready}
        aria-label={saved ? `Unsave ${meal.strMeal}` : `Save ${meal.strMeal}`}
        aria-pressed={saved}
        onClick={() => toggle(meal)}
        sx={{
          position: "absolute",
          top: 12,
          right: 12,
          bgcolor: "background.paper",
          "&:hover": { bgcolor: "background.default" },
          color: saved ? "primary.main" : "text.primary",
          minWidth: 40,
          minHeight: 40,
        }}
      >
        {saved ? <Favorite fontSize="small" /> : <FavoriteBorder fontSize="small" />}
      </IconButton>
    </Card>
  );
}
