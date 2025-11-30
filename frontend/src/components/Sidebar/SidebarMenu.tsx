import { List, ListItem, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";
import {type MenuItem } from "../../config/menuConfig";

export const SidebarMenu = ({ open, items }: { open: boolean; items: MenuItem[] }) => {
  return (
    <List sx={{ mt: 1, flexGrow: 1 }}>
      {items.map((item) => (
        <ListItem key={item.path} disablePadding sx={{ display: "block" }}>
          <ListItemButton
            component={Link}
            to={item.path}
            sx={{
              minHeight: 48,
              justifyContent: open ? "initial" : "center",
              px: 2.5,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                justifyContent: "center",
                mr: open ? 2 : "auto",
              }}
            >
              {item.icon}
            </ListItemIcon>

            <ListItemText
              primary={item.label}
              sx={{ opacity: open ? 1 : 0, transition: "opacity .2s" }}
            />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
};