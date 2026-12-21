import React, { useState } from "react";
import { useTranslation } from "react-i18next";
// material-ui
import Tooltip from "@mui/material/Tooltip";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

function Settings() {
  const { t, i18n } = useTranslation();
  const [dialogDisclaimer, setDialogDisclaimer] = useState(false);

  const currentLang = i18n.resolvedLanguage ?? i18n.language;
  const isEn = currentLang.startsWith("en");
  const isDe = currentLang.startsWith("de");

  const handleDialogDisclaimerOpen = () => setDialogDisclaimer(true);
  const handleDialogDisclaimerClose = () => setDialogDisclaimer(false);
  const handleLangChange = (lang: string) => () => {
    void i18n.changeLanguage(lang);
  };

  return (
    <React.Fragment>
      <ButtonGroup color="primary" size="small">
        <Tooltip title={isEn ? "" : t("base.toEnglish")}>
          <span>
            <Button onClick={handleLangChange("en")} disabled={isEn}>
              En
            </Button>
          </span>
        </Tooltip>
        <Tooltip title={isDe ? "" : t("base.toGerman")}>
          <span>
            <Button onClick={handleLangChange("de")} disabled={isDe}>
              De
            </Button>
          </span>
        </Tooltip>
      </ButtonGroup>
      <Box sx={{ mt: 1 }}>
        <Tooltip title="Disclaimer">
          <Button size="small" variant="outlined" color="primary" onClick={handleDialogDisclaimerOpen}>
            Disclaimer
          </Button>
        </Tooltip>
      </Box>
      <Dialog onClose={handleDialogDisclaimerClose} aria-labelledby="dialogDisclaimer" open={dialogDisclaimer}>
        <DialogContent>
          <Typography variant="h2" gutterBottom>
            {t("base.dialogFooterTitle")}
          </Typography>
          <Typography variant="body2" gutterBottom>
            {t("base.dialogFooterBody")}
          </Typography>
          <Typography variant="body2" gutterBottom>
            {t("base.dialogFooterBody2")}
          </Typography>
          <Typography variant="body2" gutterBottom>
            © Copyright {new Date().getFullYear()} Simon Buechi
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogDisclaimerClose} color="primary" variant="contained" autoFocus>
            {t("base.close")}
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}

export default Settings;
