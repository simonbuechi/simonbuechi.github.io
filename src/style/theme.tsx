import { blueGrey, brown } from "@mui/material/colors";
import { createTheme } from "@mui/material/styles";
//import logo from '../assets/logo.svg';

const black = "#000";
const headingBrown = "#2D211C";
const iconBrown = "#776A67";

// A custom theme for this app
const theme = createTheme({
  palette: {
    mode: "light",
    common: {
      black: "rgba(40, 31, 31, 1)",
      white: "#fff",
    },
    background: {
      paper: "#fff",
      default: "transparent",
    },
    error: {
      light: "#e57373",
      main: "#f44336",
      dark: "#d32f2f",
      contrastText: "rgba(185, 149, 149, 1)",
    },
    text: {
      primary: "rgba(0, 0, 0, 1)",
      secondary: "rgba(0, 0, 0, 0.64)",
      disabled: "rgba(0, 0, 0, 0.5)",
      // hint: "rgba(0, 0, 0, 0.6)",
    },
    primary: {
      light: brown[400],
      main: brown[700],
      dark: brown[900],
      contrastText: "#fff",
    },
    secondary: {
      light: blueGrey[400],
      main: blueGrey[600],
      dark: blueGrey[900],
      contrastText: "#fff",
    },
  },
  typography: {
    fontFamily: ["Source Serif Pro", "serif"].join(","),
  },
  components: {
    MuiAppBar: {
      variants: [
        {
          props: { color: "transparent" },
          style: {
            boxShadow: "none",
          },
        },
      ],
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          // any paper specific overrides if needed
        },
      },
      variants: [
        {
          props: { fullScreen: true },
          style: {
            overflow: "hidden",
          },
        },
      ],
    },
    MuiTabs: {
      variants: [
        {
          props: { orientation: "vertical" },
          style: {
            borderRight: "1px solid rgba(93, 64, 55, 0.14)",
            marginRight: 32,
            "& .MuiTabs-indicator": {
              width: 3,
              borderRadius: 2,
              backgroundColor: brown[700],
            },
          },
        },
      ],
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontFamily: "Source Serif Pro",
          fontSize: "1.08rem",
          fontWeight: 400,
          alignItems: "flex-end",
          minHeight: 42,
          paddingRight: 20,
          borderRadius: "8px 0 0 8px",
          color: "rgba(0, 0, 0, 0.6)",
          transition: "background-color 0.2s ease, color 0.2s ease",
          "&:hover": {
            color: headingBrown,
            backgroundColor: "rgba(93, 64, 55, 0.05)",
          },
          "&.Mui-selected": {
            color: headingBrown,
            fontWeight: 600,
            backgroundColor: "rgba(93, 64, 55, 0.09)",
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        h1: {
          lineHeight: "2.5",
          fontSize: "1rem",
          color: brown[900],
          fontWeight: 400,
        },
        h2: {
          fontFamily: "Playfair Display",
          fontStyle: "italic",
          fontSize: "2rem",
          lineHeight: "1.45",
          fontWeight: 600,
          color: headingBrown,
        },
        h3: {
          fontSize: "1.3rem",
          fontWeight: 600,
          color: headingBrown,
          lineHeight: "1.45",
        },
        body1: {
          fontSize: "1rem",
          lineHeight: 1.65,
        },
        body2: {
          fontSize: "0.975rem",
          lineHeight: 1.65,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: "Source Serif Pro",
          textTransform: "none",
          marginBottom: 4,
          borderRadius: 8,
        },
      },
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            color: "#fff",
            backgroundColor: brown[700],
            "&:hover": {
              backgroundColor: brown[800],
            },
          },
        },
      ],
    },
    MuiRating: {
      styleOverrides: {
        root: {
          color: brown[600],
        },
        iconEmpty: {
          color: brown[100],
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          // backgroundColor: "rgba(255,255,255,0.5)",
        },
        outlined: {
          backgroundColor: "rgba(255,255,255,0)",
          borderColor: brown[300],
        },
      },
    },
    MuiListItemSecondaryAction: {
      styleOverrides: {
        root: {
          display: "flex",
        },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          display: "block",
        },
      },
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: {
          color: iconBrown,
        },
      },
    },
    MuiList: {
      styleOverrides: {
        root: {
          paddingBottom: 24,
        },
      },
    },
    MuiAvatar: {
      variants: [
        {
          props: { color: "default" },
          style: {
            color: black,
            backgroundColor: brown[100],
          },
        },
      ],
    },
    MuiChip: {
      styleOverrides: {
        root: {
          marginRight: 5,
          marginBottom: 5,
          backgroundColor: brown[100],
        },
      },
    },
  },
});

export default theme;
