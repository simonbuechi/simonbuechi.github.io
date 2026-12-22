import { Suspense, lazy } from "react";
import { useTranslation } from "react-i18next";
import { Routes, Route, Link, Navigate, useLocation } from "react-router-dom";
import "./style/index.css";
// material-ui components
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
// navigation / app shell
import Header from "./structure/Header";
import Footer from "./structure/Footer";
import Settings from "./structure/Settings";
import { NAV_ITEMS } from "./structure/navigation";
// pages (lazy loaded)
const Start = lazy(() => import("./pages/Start"));
const About = lazy(() => import("./pages/About"));
const Offering = lazy(() => import("./pages/Offering"));
const Projects = lazy(() => import("./pages/Projects"));
const Arts = lazy(() => import("./pages/Arts"));
const Contact = lazy(() => import("./pages/Contact"));

function getActiveTab(pathname: string): number | false {
  const index = NAV_ITEMS.findIndex((item) =>
    item.to === "/" ? pathname === "/" : pathname === item.to || pathname.startsWith(item.to + "/")
  );
  return index === -1 ? false : index;
}

function App() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const activeTab = getActiveTab(pathname);

  return (
    <Container
      maxWidth="lg"
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <title>Simon Buechi</title>
      <meta name="description" content="Website of Simon Buechi" />
      <Grid
        container
        direction="row"
        spacing={0}
        sx={{
          justifyContent: "center",
          alignItems: "flex-start",
          alignContent: "flex-start",
          flex: 1,
        }}
      >
        <Header />
        <Grid size={{ xs: 12, sm: 3, lg: 3, xl: 3 }} sx={{ position: { sm: "sticky" }, top: { sm: 16 } }}>
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <Box sx={{ mt: 0 }}>
              <Tabs orientation="vertical" variant="scrollable" value={activeTab}>
                {NAV_ITEMS.map((item) => (
                  <Tab key={item.to} label={t(item.labelKey)} component={Link} to={item.to} />
                ))}
              </Tabs>
              <Box
                sx={{
                  textAlign: "right",
                  mr: 4,
                  mt: 2.5,
                }}
              >
                <Settings />
              </Box>
            </Box>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 9, lg: 9, xl: 9 }}>
          <Suspense fallback={<CircularProgress color="primary" />}>
            <Routes>
              <Route path="/" element={<Start />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Offering />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/arts/:id" element={<Arts />} />
              <Route path="/arts" element={<Arts />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Grid>
      </Grid>
      <Footer />
    </Container>
  );
}

export default App;
