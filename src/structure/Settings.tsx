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
import Link from "@mui/material/Link";

export function DisclaimerLink() {
  const { t } = useTranslation();
  const [dialogDisclaimer, setDialogDisclaimer] = useState(false);

  return (
    <>
      <Link
        component="button"
        type="button"
        variant="caption"
        color="textSecondary"
        underline="hover"
        onClick={() => setDialogDisclaimer(true)}
        sx={{ cursor: "pointer" }}
      >
        Disclaimer
      </Link>
      <Dialog onClose={() => setDialogDisclaimer(false)} aria-labelledby="dialogDisclaimer" open={dialogDisclaimer}>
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
          <Button onClick={() => setDialogDisclaimer(false)} color="primary" variant="contained" autoFocus>
            {t("base.close")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

function Settings() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.resolvedLanguage ?? i18n.language;
  const isEn = currentLang.startsWith("en");
  const isDe = currentLang.startsWith("de");

  const handleLangChange = (lang: string) => () => {
    void i18n.changeLanguage(lang);
  };

  return (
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
  );
}

export default Settings;
