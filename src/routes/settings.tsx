import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import SettingsBrightnessIcon from "@mui/icons-material/SettingsBrightness";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Container from "@mui/material/Container";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Link from "@mui/material/Link";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { useColorScheme } from "@mui/material/styles";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import type { ReactNode } from "react";

import { ScreenHeader } from "@/components/ScreenHeader";
import { useSavedCities } from "@/context/SavedCitiesContext";
import { useSettings } from "@/context/SettingsContext";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Nimbus" },
      {
        name: "description",
        content: "Choose light or dark mode, units, and manage saved cities.",
      },
      { property: "og:title", content: "Settings — Nimbus" },
      {
        property: "og:description",
        content: "Choose light or dark mode, units, and manage saved cities.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsScreen,
});

interface SettingsSectionProps {
  title: string;
  description: string;
  children: ReactNode;
}

function SettingsSection({ title, description, children }: SettingsSectionProps) {
  return (
    <Card component="section" sx={{ p: 2.5 }}>
      <Typography variant="h3" component="h2">
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>
        {description}
      </Typography>
      {children}
    </Card>
  );
}

function SettingsScreen() {
  // `mode` is undefined until the saved choice has been read in the browser.
  const { mode, setMode } = useColorScheme();
  const { units, setUnits } = useSettings();
  const { cities, clearCities } = useSavedCities();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  function handleClear() {
    clearCities();
    setConfirmOpen(false);
    setNotice("Saved cities removed");
  }

  return (
    <>
      <ScreenHeader title="Settings" />
      <Container maxWidth="sm" component="main" sx={{ py: 2.5 }}>
        <Stack spacing={2}>
          <SettingsSection
            title="Appearance"
            description="Dark mode is easier on the eyes at night. “System” follows your phone."
          >
            <ToggleButtonGroup
              exclusive
              fullWidth
              color="primary"
              value={mode ?? "system"}
              aria-label="Appearance"
              onChange={(_event, next: "system" | "light" | "dark" | null) => {
                if (next) setMode(next);
              }}
            >
              <ToggleButton value="system" sx={{ gap: 1 }}>
                <SettingsBrightnessIcon fontSize="small" aria-hidden />
                System
              </ToggleButton>
              <ToggleButton value="light" sx={{ gap: 1 }}>
                <LightModeIcon fontSize="small" aria-hidden />
                Light
              </ToggleButton>
              <ToggleButton value="dark" sx={{ gap: 1 }}>
                <DarkModeIcon fontSize="small" aria-hidden />
                Dark
              </ToggleButton>
            </ToggleButtonGroup>
          </SettingsSection>

          <SettingsSection
            title="Units"
            description="Used for temperatures and wind speed everywhere in the app."
          >
            <ToggleButtonGroup
              exclusive
              fullWidth
              color="primary"
              value={units}
              aria-label="Units"
              onChange={(_event, next: "metric" | "imperial" | null) => {
                if (next) setUnits(next);
              }}
            >
              <ToggleButton value="metric">°C · km/h</ToggleButton>
              <ToggleButton value="imperial">°F · mph</ToggleButton>
            </ToggleButtonGroup>
          </SettingsSection>

          <SettingsSection
            title="Saved cities"
            description={
              cities.length === 0
                ? "You have no saved cities."
                : `You have ${cities.length} saved ${cities.length === 1 ? "city" : "cities"}, stored on this device only.`
            }
          >
            <Button
              variant="outlined"
              color="error"
              fullWidth
              disabled={cities.length === 0}
              onClick={() => setConfirmOpen(true)}
            >
              Remove all saved cities
            </Button>
          </SettingsSection>

          <SettingsSection
            title="About"
            description="Nimbus is a phone-first weather app. Add it to your home screen from your browser's menu to open it like any other app."
          >
            <Typography variant="body2" color="text.secondary">
              Weather data by{" "}
              <Link href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">
                Open-Meteo
              </Link>
              , free and without an account.
            </Typography>
          </SettingsSection>
        </Stack>
      </Container>

      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        aria-labelledby="clear-title"
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle id="clear-title">Remove all saved cities?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Your {cities.length} saved {cities.length === 1 ? "city" : "cities"} will be removed
            from this device. This can't be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button onClick={handleClear} color="error" variant="contained">
            Remove all
          </Button>
        </DialogActions>
      </Dialog>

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
