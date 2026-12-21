import React from "react";
import { useTranslation } from "react-i18next";
// material-ui
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemIcon from "@mui/material/ListItemIcon";
import Avatar from "@mui/material/Avatar";
import ListItemSecondaryAction from "@mui/material/ListItemSecondaryAction";
import Divider from "@mui/material/Divider";
import Tooltip from "@mui/material/Tooltip";
import Rating from "@mui/material/Rating";
import Zoom from "@mui/material/Zoom";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
// icons
import Icon from "../utils/Icon";
import {
  mdiChevronDown,
  mdiEthereum,
  mdiBitcoin,
  mdiAccountGroup,
  mdiFeatureSearch,
  mdiGoogleAnalytics,
  mdiRulerSquare,
  mdiSignatureFreehand,
  mdiLanguageHtml5,
  mdiAccountVoice,
} from "@mdi/js";
// tech icons
import drizzle from "../assets/techicons/drizzle.jpg";
import solidity from "../assets/techicons/solidity.jpg";
import redux from "../assets/techicons/redux.jpg";
import react from "../assets/techicons/react.jpg";
import truffle from "../assets/techicons/truffle.jpg";
import ipfs from "../assets/techicons/ipfs.jpg";
import web3js from "../assets/techicons/webjs.jpg";

interface SkillItem {
  text: string;
  rating: number;
  icon?: React.ReactNode;
  avatarSrc?: string;
}

const RATING_LABELS: Record<number, string> = {
  1: "Basics",
  2: "Advanced",
  3: "Expert",
};

const SKILLS_CONSULTING: SkillItem[] = [
  { text: "Project management", icon: <Icon path={mdiAccountGroup} />, rating: 3 },
  { text: "Lecture & public speaking", icon: <Icon path={mdiAccountVoice} />, rating: 2 },
  { text: "Analysis & Engineering", icon: <Icon path={mdiGoogleAnalytics} />, rating: 2 },
  { text: "Research", icon: <Icon path={mdiFeatureSearch} />, rating: 2 },
  { text: "Business model development", icon: <Icon path={mdiRulerSquare} />, rating: 2 },
];

const SKILLS_BLOCKCHAINS: SkillItem[] = [
  { text: "Ethereum", icon: <Icon path={mdiEthereum} />, rating: 3 },
  { text: "Bitcoin", icon: <Icon path={mdiBitcoin} />, rating: 2 },
  { text: "Decentralized autonomous organizations (DAOs)", icon: <Icon path={mdiAccountGroup} />, rating: 3 },
  { text: "Multi-signature wallets", icon: <Icon path={mdiSignatureFreehand} />, rating: 2 },
];

const SKILLS_CODING: SkillItem[] = [
  { text: "React", avatarSrc: react, rating: 3 },
  { text: "Web3js", avatarSrc: web3js, rating: 3 },
  { text: "HTML, CSS, JS", icon: <Icon path={mdiLanguageHtml5} />, rating: 2 },
  { text: "Solidity", avatarSrc: solidity, rating: 2 },
  { text: "Drizzle", avatarSrc: drizzle, rating: 2 },
  { text: "Redux", avatarSrc: redux, rating: 2 },
  { text: "Truffle", avatarSrc: truffle, rating: 2 },
  { text: "IPFS", avatarSrc: ipfs, rating: 1 },
];

function SkillAccordion({ title, items }: { title: string; items: SkillItem[] }) {
  return (
    <Box sx={{ my: 2 }}>
      <Accordion slotProps={{ transition: { unmountOnExit: true, mountOnEnter: true } }}>
        <AccordionSummary expandIcon={<Icon path={mdiChevronDown} />}>
          <Typography>{title}</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box sx={{ width: "100%" }}>
            <List>
              <Divider />
              {items.map((item, index) => (
                <Zoom in style={{ transitionDelay: `${150 + index * 100}ms` }} key={item.text}>
                  <div>
                    <ListItem>
                      {item.avatarSrc && (
                        <ListItemAvatar>
                          <Avatar src={item.avatarSrc} variant="rounded" />
                        </ListItemAvatar>
                      )}
                      {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
                      <ListItemText
                        primary={item.text}
                        secondary={
                          <Box sx={{ display: { sm: "none" } }}>
                            <Rating name={`rating-sm-${item.text}`} value={item.rating} max={3} readOnly />
                          </Box>
                        }
                      />
                      <Tooltip title={RATING_LABELS[item.rating]}>
                        <ListItemSecondaryAction sx={{ display: { xs: "none", sm: "block" } }}>
                          <Rating name={`rating-${item.text}`} value={item.rating} max={3} readOnly />
                        </ListItemSecondaryAction>
                      </Tooltip>
                    </ListItem>
                    <Divider />
                  </div>
                </Zoom>
              ))}
            </List>
          </Box>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
}

function Offering() {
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
      <Grid size={{ xs: 12, md: 8 }}>
        <title>Simon Buechi | Services</title>
        <meta name="description" content="Simon Buechi Büchi services skills" />
        <Typography variant="h2" gutterBottom>
          {t("offering.title")}
        </Typography>
        <Typography variant="body2" gutterBottom>
          {t("offering.description")}
        </Typography>
        <SkillAccordion title={t("offering.categoryManagement")} items={SKILLS_CONSULTING} />
        <SkillAccordion title={t("offering.categoryBlockchain")} items={SKILLS_BLOCKCHAINS} />
        <SkillAccordion title={t("offering.categoryTechnologies")} items={SKILLS_CODING} />
      </Grid>
    </Grid>
  );
}

export default Offering;
