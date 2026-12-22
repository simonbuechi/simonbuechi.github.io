import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
// material-ui
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
// images
import portrait from "../assets/simonbuechi-viaferrata.webp";
import TiltFrame from "../components/TiltFrame";
// icons
import Icon from "../utils/Icon";
import { mdiWhatsapp, mdiEmail, mdiLinkedin, mdiContentCopy, mdiCheck } from "@mdi/js";

const EMAIL_ADDRESS = "simon.buechi@gmail.com";

function Contact() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable
    }
  };

  const contacts = [
    { label: "Email", href: `mailto:${EMAIL_ADDRESS}`, icon: mdiEmail, isEmail: true },
    { label: "Whatsapp", href: "https://wa.me/41787401627", icon: mdiWhatsapp, isEmail: false },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/simonbuechi", icon: mdiLinkedin, isEmail: false },
  ];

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
      <title>Simon Buechi | Contact</title>
      <meta name="description" content="Contact Simon Buechi" />
      <Grid size={{ xs: 12, md: 12 }}>
        <Typography variant="h2" gutterBottom>
          {t("offering.reachoutTitle")}
        </Typography>
        <Typography variant="body2" gutterBottom>
          {t("offering.reachoutDescription")}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        {contacts.map((item, index) => (
          <Box
            key={item.label}
            className="fade-in"
            style={{ ["--delay" as string]: `${40 + index * 60}ms` }}
            sx={{ display: "flex", alignItems: "center", gap: 0.75, mb: 1 }}
          >
            <Button
              variant="outlined"
              color="primary"
              href={item.href}
              target={item.isEmail ? undefined : "_blank"}
              rel={item.isEmail ? undefined : "noopener noreferrer"}
              startIcon={<Icon path={item.icon} />}
            >
              {item.label}
            </Button>
            {item.isEmail && (
              <Tooltip title={copied ? "Copied!" : `Copy ${EMAIL_ADDRESS}`}>
                <IconButton
                  size="small"
                  color="primary"
                  aria-label="Copy email address"
                  onClick={handleCopyEmail}
                  sx={{ mb: 0.5 }}
                >
                  <Icon path={copied ? mdiCheck : mdiContentCopy} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        ))}
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <Box className="skewed-frame-container">
          <TiltFrame reverse>
            <img src={portrait} alt="simon buechi via ferrata" loading="lazy" />
          </TiltFrame>
        </Box>
      </Grid>
    </Grid>
  );
}

export default Contact;
