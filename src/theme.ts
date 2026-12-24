import { createTheme } from "@mui/material/styles";

const displayFont = '"DM Serif Display", Georgia, serif';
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
        primary: { main: "#AF482B", contrastText: "#FFFFFF" },
        secondary: { main: "#687D56", contrastText: "#FFFFFF" },
        background: { default: "#FAF8F4", paper: "#FFFFFF" },
        text: { primary: "#292C25", secondary: "#72766C" },
        divider: "rgba(41, 44, 37, 0.12)",
      },
    },
    dark: {
      palette: {
        primary: { main: "#F3AA8B", contrastText: "#2B170F" },
        secondary: { main: "#B0C29C", contrastText: "#182312" },
        background: { default: "#1B201B", paper: "#242B24" },
        text: { primary: "#F8F3EA", secondary: "#B3BCAD" },
        divider: "rgba(248, 243, 234, 0.12)",
      },
    },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: bodyFont,
    h1: { fontFamily: displayFont, fontWeight: 400, fontSize: "4.5rem", lineHeight: 1 },
    h2: { fontFamily: displayFont, fontWeight: 400, fontSize: "1.9rem", lineHeight: 1.2 },
    h3: { fontFamily: displayFont, fontWeight: 400, fontSize: "1.5rem", lineHeight: 1.3 },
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
