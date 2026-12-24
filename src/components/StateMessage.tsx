import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

interface StateMessageProps {
  icon: ReactNode;
  title: string;
  description: string;
  /** Optional button, for example "Try again". */
  action?: ReactNode;
  /** Errors are announced to screen readers straight away. */
  tone?: "neutral" | "error";
}

/** The centred message used for every empty state and error state in the app. */
export function StateMessage({
  icon,
  title,
  description,
  action,
  tone = "neutral",
}: StateMessageProps) {
  return (
    <Stack
      role={tone === "error" ? "alert" : "status"}
      spacing={1.5}
      sx={{ alignItems: "center", textAlign: "center", px: 2, py: 5 }}
    >
      <Box
        sx={{
          display: "grid",
          placeItems: "center",
          width: 72,
          height: 72,
          borderRadius: "50%",
          bgcolor: "action.hover",
          color: tone === "error" ? "error.main" : "primary.main",
          "& svg": { fontSize: 34 },
        }}
      >
        {icon}
      </Box>
      <Typography variant="h3" component="h2">
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 320 }}>
        {description}
      </Typography>
      {action ? <Box sx={{ pt: 1 }}>{action}</Box> : null}
    </Stack>
  );
}
