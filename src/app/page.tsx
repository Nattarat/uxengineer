import Image from "next/image";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";

const sections = [
  { href: "/vmp", label: "VMP" },
  { href: "/cmp", label: "CMP" },
  { href: "/bms", label: "BMS" },
];

const invertInDark = {
  "@media (prefers-color-scheme: dark)": { filter: "invert(1)" },
};

export default function Home() {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
      }}
    >
      <Box
        component="main"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: { xs: "center", sm: "flex-start" },
          justifyContent: "space-between",
          width: "100%",
          maxWidth: 768,
          minHeight: "100vh",
          py: 16,
          px: 8,
          bgcolor: "background.paper",
        }}
      >
        <Box sx={{ display: "flex", ...invertInDark }}>
          <Image
            src="/icons/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
        </Box>

        <Stack
          spacing={3}
          sx={{
            alignItems: { xs: "center", sm: "flex-start" },
            textAlign: { xs: "center", sm: "left" },
          }}
        >
          <Typography
            variant="h1"
            sx={{
              maxWidth: 320,
              fontSize: "1.875rem",
              fontWeight: 600,
              lineHeight: "2.5rem",
              letterSpacing: "-0.025em",
            }}
          >
            To get started, edit the{" "}
            <Box
              component="code"
              sx={{
                px: 0.75,
                py: 0.25,
                borderRadius: 1,
                bgcolor: "action.hover",
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.9em",
              }}
            >
              page.tsx
            </Box>{" "}
            file.
          </Typography>
          <Typography
            sx={{ maxWidth: 448, fontSize: "1.125rem", lineHeight: 2 }}
            color="text.secondary"
          >
            Looking for a starting point or more instructions? Head over to{" "}
            <Link
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
              color="text.primary"
              underline="none"
              sx={{ fontWeight: 500 }}
            >
              Templates
            </Link>{" "}
            or the{" "}
            <Link
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
              color="text.primary"
              underline="none"
              sx={{ fontWeight: 500 }}
            >
              Learning
            </Link>{" "}
            center.
          </Typography>
        </Stack>

        <Stack component="nav" direction="row" spacing={3}>
          {sections.map(({ href, label }) => (
            <NextLink key={href} href={href}>
              <Typography color="primary">{label}</Typography>
            </NextLink>
          ))}
        </Stack>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ width: { xs: "100%", sm: "auto" } }}
        >
          <Button
            variant="contained"
            disableElevation
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            startIcon={
              <Box sx={{ display: "flex", ...invertInDark }}>
                <Image
                  src="/logos/vercel.svg"
                  alt="Vercel logomark"
                  width={16}
                  height={14}
                />
              </Box>
            }
            sx={{
              height: 48,
              minWidth: 158,
              px: 2.5,
              borderRadius: 999,
              textTransform: "none",
              fontSize: "1rem",
              bgcolor: "text.primary",
              color: "background.paper",
              "&:hover": { bgcolor: "text.secondary" },
            }}
          >
            Deploy Now
          </Button>
          <Button
            variant="outlined"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              height: 48,
              minWidth: 158,
              px: 2.5,
              borderRadius: 999,
              textTransform: "none",
              fontSize: "1rem",
              color: "text.primary",
              borderColor: "divider",
              "&:hover": { borderColor: "divider", bgcolor: "action.hover" },
            }}
          >
            Documentation
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
