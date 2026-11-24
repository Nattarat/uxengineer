"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        background: { default: "#fafafa", paper: "#ffffff" },
        text: { primary: "#171717" },
      },
    },
    dark: {
      palette: {
        background: { default: "#000000", paper: "#000000" },
        text: { primary: "#ededed" },
      },
    },
  },
  typography: {
    fontFamily: "var(--font-geist-sans), Arial, Helvetica, sans-serif",
  },
});

export default theme;
