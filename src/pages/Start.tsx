import React from "react";
import { useTranslation } from "react-i18next";
//material-ui
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import PolaroidStack from "../components/PolaroidStack";

function Start() {
  const { t } = useTranslation();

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
      <Grid size={{ xs: 12, md: 12 }}>
        <Typography variant="h2" gutterBottom>
          {t("start.title")}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12, md: 7 }}>
        <Box
          sx={{
            mb: 3,
            maxWidth: "60ch",
          }}
        >
          <Typography variant="h3" gutterBottom>
            {t("about.personTitle")}
          </Typography>
          <Typography variant="body2" gutterBottom className="fade-in" style={{ ["--delay" as string]: "60ms" }}>
            {t("start.paragraph1")}
          </Typography>
          <Typography variant="body2" gutterBottom className="fade-in" style={{ ["--delay" as string]: "120ms" }}>
            {t("about.body1")}
          </Typography>
          <Typography variant="body2" gutterBottom className="fade-in" style={{ ["--delay" as string]: "180ms" }}>
            {t("about.body2")}
          </Typography>
          <Typography variant="body2" gutterBottom className="fade-in" style={{ ["--delay" as string]: "240ms" }}>
            {t("about.body3")}
          </Typography>
          <Typography variant="body2" gutterBottom className="fade-in" style={{ ["--delay" as string]: "300ms" }}>
            {t("about.body4")}
          </Typography>
        </Box>
      </Grid>
      <Grid size={{ xs: 12, md: 5 }}>
        <Box sx={{ mb: 4 }}>
          <PolaroidStack />
        </Box>
      </Grid>
    </Grid>
  );
}

export default Start;
