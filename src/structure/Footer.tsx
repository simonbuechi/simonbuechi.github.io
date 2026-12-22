import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import { DisclaimerLink } from "./Settings";

function Footer() {
  return (
    <Grid container component="footer" sx={{ mt: "auto" }}>
      <Grid size={{ xs: 12, sm: 3, lg: 3, xl: 3 }} sx={{ display: { xs: "none", sm: "block" } }}>
        &nbsp;
      </Grid>
      <Grid size={{ xs: 12, sm: 9, lg: 9, xl: 9 }}>
        <Box sx={{ mt: 6, mb: 2 }}>
          <Divider sx={{ mb: 1 }} />
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1 }}>
            <Typography variant="caption" color="textSecondary">
              Copyright {new Date().getFullYear()} Simon Buechi | v{__APP_VERSION__}
            </Typography>
            <DisclaimerLink />
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
}

export default Footer;
