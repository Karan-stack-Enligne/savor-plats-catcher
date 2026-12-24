import BookmarkIcon from "@mui/icons-material/Bookmark";
import SearchIcon from "@mui/icons-material/Search";
import SettingsIcon from "@mui/icons-material/Settings";
import BottomNavigation from "@mui/material/BottomNavigation";
import Paper from "@mui/material/Paper";
import { useLocation } from "@tanstack/react-router";

import { BottomNavigationActionLink } from "@/components/links";

/** Height of the bar, used by the layout to keep content from hiding behind it. */
export const BOTTOM_NAV_HEIGHT = 64;

function activeTab(pathname: string): "search" | "saved" | "settings" {
  if (pathname.startsWith("/saved")) return "saved";
  if (pathname.startsWith("/settings")) return "settings";
  return "search";
}

/** Bottom navigation shown on every screen: Search, Saved, Settings. */
export function BottomNav() {
  const pathname = useLocation({ select: (location) => location.pathname });

  return (
    <Paper
      component="nav"
      aria-label="Main"
      square
      elevation={0}
      sx={{
        display: { xs: "block", sm: "none" },
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        borderTop: 1,
        borderColor: "divider",
        pb: "env(safe-area-inset-bottom)",
      }}
    >
      <BottomNavigation
        showLabels
        value={activeTab(pathname)}
        sx={{ height: BOTTOM_NAV_HEIGHT, maxWidth: 600, mx: "auto", bgcolor: "transparent" }}
      >
        <BottomNavigationActionLink to="/" value="search" label="Discover" icon={<SearchIcon />} />
        <BottomNavigationActionLink
          to="/saved"
          value="saved"
          label="Favourites"
          icon={<BookmarkIcon />}
        />
        <BottomNavigationActionLink
          to="/settings"
          value="settings"
          label="Settings"
          icon={<SettingsIcon />}
        />
      </BottomNavigation>
    </Paper>
  );
}
