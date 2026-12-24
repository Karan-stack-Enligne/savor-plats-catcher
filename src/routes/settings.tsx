import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useColorScheme } from "@mui/material/styles";
import {
  Button,
  Card,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { recipeHead } from "@/api/recipes";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useRecipes } from "@/context/RecipesContext";
export const Route = createFileRoute("/settings")({
  head: () =>
    recipeHead(
      "Settings",
      "Make Savor yours. Choose your appearance and manage your recipe collection.",
    ),
  component: Settings,
});
function Settings() {
  const { mode, setMode } = useColorScheme();
  const { meals, clear } = useRecipes();
  const [open, setOpen] = useState(false);
  return (
    <>
      <ScreenHeader title="Savor" />
      <Container maxWidth="sm" component="main" sx={{ py: 5 }}>
        <Typography variant="h2" sx={{ mb: 3 }}>
          Make yourself at home
        </Typography>
        <Stack spacing={3}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h3">Appearance</Typography>
            <Typography color="text.secondary" sx={{ my: 2 }}>
              Choose the look that feels right for you.
            </Typography>
            <ToggleButtonGroup
              exclusive
              fullWidth
              value={mode ?? "system"}
              onChange={(_, next: "light" | "dark" | "system" | null) => {
                if (next) setMode(next);
              }}
              aria-label="Appearance"
            >
              {["system", "light", "dark"].map((m) => (
                <ToggleButton key={m} value={m}>
                  {m[0]?.toUpperCase()}
                  {m.slice(1)}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </Card>
          <Card sx={{ p: 3 }}>
            <Typography variant="h3">Your recipe collection</Typography>
            <Typography color="text.secondary" sx={{ my: 2 }}>
              {meals.length} saved recipes. Favourites are stored on this device only.
            </Typography>
            <Button
              variant="outlined"
              color="error"
              disabled={!meals.length}
              onClick={() => setOpen(true)}
            >
              Clear favourites
            </Button>
          </Card>
          <Typography variant="body2" color="text.secondary">
            Savor brings a little inspiration to your kitchen. Recipe information and photos are
            provided by TheMealDB.
          </Typography>
        </Stack>
      </Container>
      <Dialog open={open} onClose={() => setOpen(false)} aria-labelledby="clear-title">
        <DialogTitle id="clear-title">Clear your favourites?</DialogTitle>
        <DialogContent>
          This removes all saved recipes from this device. This cannot be undone.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            color="error"
            onClick={() => {
              clear();
              setOpen(false);
            }}
          >
            Clear favourites
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
