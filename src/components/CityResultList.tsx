import BookmarkIcon from "@mui/icons-material/Bookmark";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Avatar from "@mui/material/Avatar";
import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemText from "@mui/material/ListItemText";

import { cityRegion } from "@/api/openMeteo";
import type { City } from "@/api/openMeteo";
import { ListItemButtonLink } from "@/components/links";

interface CityResultListProps {
  cities: City[];
  /** Tells the list which cities are already saved, to mark them with a bookmark. */
  isSaved: (cityId: number) => boolean;
}

/** Search results. Tapping a row opens that city's forecast. */
export function CityResultList({ cities, isSaved }: CityResultListProps) {
  return (
    <Card>
      <List disablePadding aria-label="Matching cities">
        {cities.map((city, index) => (
          <ListItem key={city.id} disablePadding divider={false}>
            <ListItemButtonLink
              to="/city/$cityId"
              params={{ cityId: String(city.id) }}
              sx={{ px: 2, gap: 0.5 }}
            >
              <ListItemAvatar>
                <Avatar
                  aria-hidden
                  sx={{
                    bgcolor: "action.selected",
                    color: "primary.main",
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  {city.country_code ?? "–"}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={city.name}
                secondary={cityRegion(city) || "Region unknown"}
                slotProps={{
                  primary: { noWrap: true, sx: { fontWeight: 600 } },
                  secondary: { noWrap: true },
                }}
                sx={{ minWidth: 0 }}
              />
              {isSaved(city.id) ? (
                <BookmarkIcon color="primary" fontSize="small" titleAccess="Saved" />
              ) : null}
              <ChevronRightIcon aria-hidden sx={{ color: "text.secondary" }} />
            </ListItemButtonLink>
            {index < cities.length - 1 ? (
              <Divider
                component="div"
                sx={{ position: "absolute", bottom: 0, left: 72, right: 0 }}
              />
            ) : null}
          </ListItem>
        ))}
      </List>
    </Card>
  );
}
