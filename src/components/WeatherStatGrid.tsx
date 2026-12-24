import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

export interface WeatherStat {
  label: string;
  value: string;
  /** Small extra line, e.g. the wind direction. */
  hint?: string;
  icon: ReactNode;
}

interface WeatherStatGridProps {
  stats: WeatherStat[];
}

/** Two-column grid of small cards: humidity, wind, UV index, sunrise… */
export function WeatherStatGrid({ stats }: WeatherStatGridProps) {
  return (
    <Box
      component="dl"
      sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 1.5, m: 0 }}
    >
      {stats.map((stat) => (
        <Card key={stat.label} sx={{ p: 2 }}>
          <Stack
            direction="row"
            spacing={0.75}
            sx={{ alignItems: "center", color: "text.secondary", "& svg": { fontSize: 18 } }}
          >
            {stat.icon}
            <Typography variant="overline" component="dt" noWrap>
              {stat.label}
            </Typography>
          </Stack>
          <Typography variant="h3" component="dd" sx={{ m: 0, mt: 0.5, fontSize: "1.375rem" }}>
            {stat.value}
          </Typography>
          {stat.hint ? (
            <Typography variant="body2" color="text.secondary">
              {stat.hint}
            </Typography>
          ) : null}
        </Card>
      ))}
    </Box>
  );
}
