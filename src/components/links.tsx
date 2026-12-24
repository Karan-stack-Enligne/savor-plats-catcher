import { createLink } from "@tanstack/react-router";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import type { BottomNavigationActionProps } from "@mui/material/BottomNavigationAction";
import Button from "@mui/material/Button";
import type { ButtonProps } from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import type { CardActionAreaProps } from "@mui/material/CardActionArea";
import Chip from "@mui/material/Chip";
import type { ChipProps } from "@mui/material/Chip";
import ListItemButton from "@mui/material/ListItemButton";
import type { ListItemButtonProps } from "@mui/material/ListItemButton";

/**
 * MUI components that navigate. Each one renders an <a> and is wrapped with the
 * router's `createLink`, so it accepts `to` and `params` like a normal <Link>.
 */

function ButtonAnchor(props: ButtonProps<"a">) {
  return <Button {...props} component="a" />;
}
export const ButtonLink = createLink(ButtonAnchor);

function ListItemButtonAnchor(props: ListItemButtonProps<"a">) {
  return <ListItemButton {...props} component="a" />;
}
export const ListItemButtonLink = createLink(ListItemButtonAnchor);

function CardActionAreaAnchor(props: CardActionAreaProps<"a">) {
  return <CardActionArea {...props} component="a" />;
}
export const CardActionAreaLink = createLink(CardActionAreaAnchor);

function ChipAnchor(props: ChipProps<"a">) {
  return <Chip clickable {...props} component="a" />;
}
export const ChipLink = createLink(ChipAnchor);

function BottomNavigationActionAnchor(props: BottomNavigationActionProps<"a">) {
  return <BottomNavigationAction {...props} component="a" />;
}
export const BottomNavigationActionLink = createLink(BottomNavigationActionAnchor);
