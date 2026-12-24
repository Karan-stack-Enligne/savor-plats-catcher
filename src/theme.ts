import { createTheme } from "@mui/material/styles";

const displayFont = '"Sora", "Figtree", system-ui, sans-serif';
const bodyFont = '"Figtree", system-ui, -apple-system, "Segoe UI", sans-serif';

/**
 * One theme for the whole app. `colorSchemes` holds the light and dark palettes,
 * and `cssVariables` lets MUI switch between them by toggling a class on <html>.
 */
export const theme = createTheme({
  cssVariables: { colorSchemeSelector: "class" },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: "#2B56E0", contrastText: "#FFFFFF" },
        secondary: { main: "#F28A2E", contrastText: "#1B1300" },
        background: { default: "#F2F5FB", paper: "#FFFFFF" },
        text: { primary: "#0F1B33", secondary: "#55627D" },
        divider: "rgba(15, 27, 51, 0.10)",
      },
    },
    dark: {
      palette: {
        primary: { main: "#8FB2FF", contrastText: "#07122B" },
        secondary: { main: "#FFB265", contrastText: "#241300" },
        background: { default: "#0A1120", paper: "#121B2E" },
        text: { primary: "#EEF3FF", secondary: "#9DABC6" },
        divider: "rgba(238, 243, 255, 0.12)",
      },
    },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: bodyFont,
    h1: { fontFamily: displayFont, fontWeight: 600, fontSize: "4.5rem", lineHeight: 1 },
    h2: { fontFamily: displayFont, fontWeight: 600, fontSize: "1.75rem", lineHeight: 1.2 },
    h3: { fontFamily: displayFont, fontWeight: 600, fontSize: "1.125rem", lineHeight: 1.3 },
    h6: { fontFamily: displayFont, fontWeight: 600, fontSize: "1.125rem" },
    subtitle1: { fontWeight: 600 },
    subtitle2: { fontWeight: 600 },
    overline: { fontWeight: 700, letterSpacing: "0.08em", lineHeight: 1.6 },
    button: { fontWeight: 600, textTransform: "none" },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { minHeight: 48, borderRadius: 14, paddingInline: 20 } },
    },
    MuiIconButton: {
      styleOverrides: { root: { minWidth: 48, minHeight: 48 } },
    },
    MuiToggleButton: {
      styleOverrides: { root: { minHeight: 48, textTransform: "none", fontWeight: 600 } },
    },
    MuiCard: {
      defaultProps: { variant: "outlined" },
      styleOverrides: { root: { borderRadius: 20 } },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600 } },
    },
    MuiListItemButton: {
      styleOverrides: { root: { minHeight: 64 } },
    },
    MuiBottomNavigationAction: {
      styleOverrides: { root: { minWidth: 72 } },
    },
  },
});
