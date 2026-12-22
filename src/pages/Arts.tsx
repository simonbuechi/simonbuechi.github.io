import React, { Suspense, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams, useNavigate } from "react-router-dom";
// material-ui
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import CircularProgress from "@mui/material/CircularProgress";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Switch from "@mui/material/Switch";
import Collapse from "@mui/material/Collapse";
import FormControlLabel from "@mui/material/FormControlLabel";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import Tooltip from "@mui/material/Tooltip";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemText from "@mui/material/ListItemText";
import Paper from "@mui/material/Paper";
// icons
import Icon from "../utils/Icon";
import { mdiClose, mdiOpenInNew, mdiImage, mdiCheck, mdiRadioboxBlank, mdiRefresh } from "@mdi/js";
// custom
import { artworkIndex } from "../artworks/ArtworkIndex";

const STATIC_IMAGE_URL = "https://gateway.pinata.cloud/ipfs/QmaQF2DBoFtsqZ7G3EmWghtt2REwYYCsyWUJ2jbouf39Xv/";

type FilterKey = "all" | "starred" | "noise" | "color" | "animated";

const FILTERS: readonly { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "starred", label: "Favorites" },
  { key: "noise", label: "Seed Supported" },
  { key: "color", label: "Color Theory" },
  { key: "animated", label: "Animated" },
];

const formatDate = (date: Date | string | number) =>
  Intl.DateTimeFormat("default", { year: "2-digit", month: "long", day: "numeric" }).format(new Date(date));

const Arts = () => {
  const { t } = useTranslation();
  const [dialog, setDialog] = useState(false);
  const [currentContent, setCurrentContent] = useState<React.ReactNode>(null);
  const [currentTitle, setCurrentTitle] = useState("");
  const [runKey, setRunKey] = useState(0);
  const [customCollapsed, setCustomCollapsed] = useState(false);
  const [seed, setSeed] = useState<string | null>(() => window.localStorage.getItem("seed"));
  const [customField, setCustomField] = useState(() => window.localStorage.getItem("seed") ?? "");
  const [filter, setFilter] = useState<FilterKey>("starred");
  const navigate = useNavigate();
  const { id } = useParams();

  const handleDialogClose = () => {
    setDialog(false);
    setCurrentTitle("");
    setCurrentContent(null);
    navigate("/arts", { replace: false });
  };

  useEffect(() => {
    if (id) {
      const currentArtwork = artworkIndex.find((x) => x.id === id);
      if (currentArtwork) {
        setCurrentTitle(currentArtwork.primary);
        setCurrentContent(currentArtwork.content);
        setRunKey((k) => k + 1);
        setDialog(true);
      }
    } else {
      setDialog(false);
      setCurrentTitle("");
      setCurrentContent(null);
    }
  }, [id]);

  const storeSeed = () => {
    window.localStorage.setItem("seed", customField);
    setSeed(customField);
  };

  const removeSeed = () => {
    window.localStorage.removeItem("seed");
    setSeed(null);
    setCustomField("");
  };

  const matchesFilter = (item: (typeof artworkIndex)[number]): boolean => {
    switch (filter) {
      case "all":
        return true;
      case "starred":
        return !!item.starred;
      case "noise":
        return !!item.noise;
      case "color":
        return !!item.color;
      case "animated":
        return !!item.animated;
    }
  };

  return (
    <Grid
      container
      direction="row"
      spacing={4}
      sx={{
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <title>Simon Buechi Artworks</title>
      <meta name="description" content="Generative artworks created with p5.js" />
      <Grid size={{ xs: 12, md: 12 }}>
        <Typography variant="h2" gutterBottom>
          {t("arts.title")}
        </Typography>
        <Typography variant="body2" gutterBottom>
          {t("arts.about")}
        </Typography>
        <Typography variant="body2" gutterBottom>
          {t("arts.draftsAbout")}
        </Typography>
        <Box sx={{ mt: 1, mb: 3 }}>
          <Button
            color="primary"
            variant="outlined"
            component="a"
            href="https://p5js.org"
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<Icon path={mdiOpenInNew} />}
          >
            Learn about P5
          </Button>
        </Box>
        <Tooltip title={t("arts.seedSwitchTooltip")}>
          <FormControlLabel
            value="end"
            control={<Switch color="primary" checked={customCollapsed} onChange={(_, checked) => setCustomCollapsed(checked)} />}
            label={t("arts.seedSwitchLabel")}
            labelPlacement="end"
          />
        </Tooltip>
        <Collapse in={customCollapsed}>
          <TextField
            name="seed"
            label={t("arts.seedLabel")}
            helperText={t("arts.seedHelper")}
            fullWidth
            margin="normal"
            variant="outlined"
            value={customField}
            onChange={(event) => setCustomField(event.target.value)}
            disabled={seed !== null}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    {seed === null ? (
                      <Button color="primary" variant="contained" onClick={storeSeed}>
                        {t("base.save")}
                      </Button>
                    ) : (
                      <Button color="primary" variant="contained" onClick={removeSeed} startIcon={<Icon path={mdiClose} />}>
                        {t("base.remove")}
                      </Button>
                    )}
                  </InputAdornment>
                ),
              },
            }}
          />
        </Collapse>
        <Box sx={{ my: 3 }}>
          <Typography variant="h2" gutterBottom>
            {t("arts.draftsTitle")}
          </Typography>
          <Paper>
            <Box sx={{ py: 2, px: 2 }}>
              {FILTERS.map(({ key, label }) => {
                const active = filter === key;
                return (
                  <Chip
                    key={key}
                    color={active ? "primary" : "default"}
                    size="small"
                    label={label}
                    variant={active ? "filled" : "outlined"}
                    clickable
                    onClick={() => setFilter(key)}
                    icon={<Icon path={active ? mdiCheck : mdiRadioboxBlank} />}
                  />
                );
              })}
            </Box>
            <List dense>
              {artworkIndex.map(
                (item, index) =>
                  matchesFilter(item) && (
                    <div className="fade-in" style={{ ["--delay" as string]: `${Math.min(index * 25, 250)}ms` }} key={item.id}>
                      <ListItem
                        disablePadding
                        secondaryAction={
                          <>
                            {item.staticImage && (
                              <Tooltip title={t("arts.artworkTooltipImage")}>
                                <IconButton
                                  edge="end"
                                  href={STATIC_IMAGE_URL + "large/" + item.id + ".jpg"}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <Icon path={mdiImage} />
                                </IconButton>
                              </Tooltip>
                            )}
                            {item.link && (
                              <Tooltip title={t("arts.artworkTooltipLink")}>
                                <IconButton edge="end" href={item.link} target="_blank" rel="noopener noreferrer">
                                  <Icon path={mdiOpenInNew} />
                                </IconButton>
                              </Tooltip>
                            )}
                          </>
                        }
                      >
                        <ListItemButton component={Link} to={"/arts/" + item.id}>
                          <Tooltip title={t("arts.artworkTooltipShow")}>
                            <ListItemAvatar color="secondary">
                              <Avatar>{index}</Avatar>
                            </ListItemAvatar>
                          </Tooltip>
                          <ListItemText primary={`${item.primary} (${formatDate(item.date)})`} secondary={item.secondary} />
                        </ListItemButton>
                      </ListItem>
                    </div>
                  )
              )}
            </List>
          </Paper>
        </Box>
        <Dialog fullScreen onClose={handleDialogClose} aria-labelledby="dialog" open={dialog}>
          <AppBar color="transparent" position="fixed">
            <Toolbar sx={{ gap: 1 }}>
              <Button startIcon={<Icon path={mdiClose} />} color="primary" variant="contained" onClick={handleDialogClose}>
                {currentTitle}
              </Button>
              <Tooltip title="Re-run">
                <IconButton
                  color="primary"
                  aria-label="Re-run artwork"
                  onClick={() => setRunKey((k) => k + 1)}
                  sx={{ backgroundColor: "rgba(255,255,255,0.85)", "&:hover": { backgroundColor: "#fff" } }}
                >
                  <Icon path={mdiRefresh} />
                </IconButton>
              </Tooltip>
            </Toolbar>
          </AppBar>
          <Suspense fallback={<CircularProgress color="primary" />}>
            <Box key={`${id ?? ""}-${seed ?? ""}-${runKey}`}>{currentContent}</Box>
          </Suspense>
        </Dialog>
      </Grid>
    </Grid>
  );
};

export default Arts;
