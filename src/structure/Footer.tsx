import React from "react";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";

function Footer() {
  return (
    <React.Fragment>
      <Grid size={{ xs: 12, sm: 3, lg: 3, xl: 3 }}>&nbsp;</Grid>
      <Grid size={{ xs: 12, sm: 9, lg: 9, xl: 9 }}>
        <Box
          sx={{
            mt: 10,
            mb: 2,
          }}
        >
          <Divider />
          <Typography variant="caption" color="textSecondary" gutterBottom>
            Copyright {new Date().getFullYear()} Simon Buechi | v{__APP_VERSION__}
          </Typography>
        </Box>
      </Grid>
    </React.Fragment>
  );
}

export default Footer;
