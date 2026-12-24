import SearchOffIcon from "@mui/icons-material/SearchOff";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import CssBaseline from "@mui/material/CssBaseline";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import { ThemeProvider } from "@mui/material/styles";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { RecipesProvider } from "../context/RecipesContext";
import appCss from "../styles.css?url";
import { BOTTOM_NAV_HEIGHT, BottomNav } from "../components/BottomNav";
import { ButtonLink } from "../components/links";
import { StateMessage } from "../components/StateMessage";
import { SavedCitiesProvider } from "../context/SavedCitiesContext";
import { SettingsProvider } from "../context/SettingsContext";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { registerServiceWorker } from "../pwa/registerServiceWorker";
import { theme } from "../theme";

const APP_NAME = "Savor";
const APP_DESCRIPTION =
  "Find your next favourite dish. Discover recipes, explore ingredients, and save the meals you love.";

function NotFoundComponent() {
  return (
    <Container maxWidth="sm" component="main" sx={{ pt: 6 }}>
      <StateMessage
        icon={<SearchOffIcon />}
        title="Page not found"
        description="This page doesn't exist. Head back to the search screen to find a recipe."
        action={
          <ButtonLink to="/" variant="contained">
            Go to search
          </ButtonLink>
        }
      />
    </Container>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <Container maxWidth="sm" component="main" sx={{ pt: 6 }}>
      <StateMessage
        tone="error"
        icon={<ErrorOutlineIcon />}
        title="This screen didn't load"
        description="Something went wrong on our side. Try again, or go back to the search screen."
        action={
          <Button
            variant="contained"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
          >
            Try again
          </Button>
        }
      />
    </Container>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: `${APP_NAME} — Recipe finder` },
      { name: "description", content: APP_DESCRIPTION },
      { name: "application-name", content: APP_NAME },
      { name: "apple-mobile-web-app-title", content: APP_NAME },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "theme-color", content: "#AF482B", media: "(prefers-color-scheme: light)" },
      { name: "theme-color", content: "#1B201B", media: "(prefers-color-scheme: dark)" },
      { property: "og:title", content: `${APP_NAME} — Recipe finder` },
      { property: "og:description", content: APP_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    // The colour-scheme script adds a "light" or "dark" class before React starts.
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <InitColorSchemeScript attribute="class" defaultMode="system" />
        <ThemeProvider theme={theme} defaultMode="system">
          <CssBaseline enableColorScheme />
          {children}
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    void registerServiceWorker();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <RecipesProvider>
        <SettingsProvider>
          <SavedCitiesProvider>
            <Box
              sx={{
                minHeight: "100dvh",
                pb: `calc(${BOTTOM_NAV_HEIGHT}px + env(safe-area-inset-bottom))`,
              }}
            >
              {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
              <Outlet />
            </Box>
            <BottomNav />
          </SavedCitiesProvider>
        </SettingsProvider>
      </RecipesProvider>
    </QueryClientProvider>
  );
}
