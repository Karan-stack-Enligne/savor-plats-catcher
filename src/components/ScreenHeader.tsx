import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import { ButtonLink } from "@/components/links";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { useCanGoBack, useNavigate, useRouter } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { OfflineBanner } from "@/components/OfflineBanner";

interface ScreenHeaderProps {
  title: string;
  /** Shows a back arrow on the left (used by the detail screen). */
  showBack?: boolean;
  /** Button shown on the right, for example the "save city" toggle. */
  action?: ReactNode;
}

/** The AppBar at the top of every screen. */
export function ScreenHeader({ title, showBack = false, action }: ScreenHeaderProps) {
  const router = useRouter();
  const navigate = useNavigate();
  const canGoBack = useCanGoBack();

  function goBack() {
    // Opened from a shared link there is no previous screen, so go to the search screen.
    if (canGoBack) router.history.back();
    else void navigate({ to: "/" });
  }

  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{
        bgcolor: "background.default",
        color: "text.primary",
        borderBottom: 1,
        borderColor: "divider",
        pt: "env(safe-area-inset-top)",
      }}
    >
      <OfflineBanner />
      <Container maxWidth="lg" disableGutters>
        <Toolbar sx={{ minHeight: 64, px: showBack ? 1 : 2.5, gap: 1 }}>
          {showBack ? (
            <IconButton onClick={goBack} aria-label="Go back" color="inherit">
              <ArrowBackIcon />
            </IconButton>
          ) : null}
          {!showBack && <RestaurantMenuIcon color="primary" />}
          <Typography variant="h6" component="h1" noWrap sx={{ flexGrow: 1, minWidth: 0 }}>
            {title}
          </Typography>
          <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 1 }}>
            <ButtonLink to="/" color="inherit">
              Discover
            </ButtonLink>
            <ButtonLink to="/saved" color="inherit">
              Favourites
            </ButtonLink>
            <ButtonLink to="/settings" color="inherit">
              Settings
            </ButtonLink>
          </Box>
          {action ? <Box sx={{ flexShrink: 0, mr: showBack ? 0 : -1.5 }}>{action}</Box> : null}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
