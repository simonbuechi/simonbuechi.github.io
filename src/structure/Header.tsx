import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
// material-ui
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
// icons
import Icon from "../utils/Icon";
import { mdiMenu, mdiClose } from "@mdi/js";
// custom
import Settings from "./Settings";
import { NAV_ITEMS } from "./navigation";

function isRouteActive(pathname: string, to: string): boolean {
  return to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(to + "/");
}

function Header() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleDrawerOpen = () => setDrawerOpen(true);
  const handleDrawerClose = () => setDrawerOpen(false);

  const brandSx = {
    display: "inline-block",
    lineHeight: 2.5,
    fontSize: "1.05rem",
    fontWeight: 600,
    color: "primary.dark",
    textDecoration: "none",
    transition: "opacity 0.2s ease",
    "&:hover": {
      opacity: 0.72,
    },
  };

  return (
    <React.Fragment>
      {/* Desktop header */}
      <Grid size={{ xs: 12, sm: 3, lg: 3, xl: 3 }} sx={{ display: { xs: "none", sm: "block" } }}>
        <Box sx={{ mt: 2, mr: 2, textAlign: "center" }} />
      </Grid>
      <Grid size={{ xs: 12, sm: 9, lg: 9, xl: 9 }} sx={{ display: { xs: "none", sm: "block" } }}>
        <Box sx={{ mt: 2, mb: 4 }}>
          <Typography component={Link} to="/" sx={brandSx}>
            {t("base.title")}
          </Typography>
          <Divider />
        </Box>
      </Grid>

      {/* Mobile header with top-right menu button */}
      <Grid size={{ xs: 12 }} sx={{ display: { xs: "block", sm: "none" } }}>
        <Box sx={{ my: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Typography component={Link} to="/" sx={brandSx}>
              {t("base.title")}
            </Typography>
            <IconButton aria-label={t("base.menu")} onClick={handleDrawerOpen} color="primary">
              <Icon path={mdiMenu} />
            </IconButton>
          </Box>
          <Divider />
        </Box>
      </Grid>

      {/* Mobile slide-over navigation drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={handleDrawerClose}
        slotProps={{
          paper: {
            sx: { width: 260, p: 2 },
          },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
          <Typography variant="h3" sx={{ pl: 1 }}>
            {t("base.menu")}
          </Typography>
          <IconButton aria-label={t("base.close")} onClick={handleDrawerClose} size="small">
            <Icon path={mdiClose} />
          </IconButton>
        </Box>
        <Divider sx={{ mb: 1 }} />
        <List>
          {NAV_ITEMS.map((item) => (
            <ListItemButton
              key={item.to}
              selected={isRouteActive(pathname, item.to)}
              onClick={handleDrawerClose}
              component={Link}
              to={item.to}
            >
              <ListItemText primary={t(item.labelKey)} />
            </ListItemButton>
          ))}
          <ListItem sx={{ mt: 1 }}>
            <Settings />
          </ListItem>
        </List>
      </Drawer>
    </React.Fragment>
  );
}

export default Header;
