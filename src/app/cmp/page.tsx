import type { Metadata } from "next";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

export const metadata: Metadata = {
  title: "CMP",
};

export default function CmpPage() {
  return (
    <Container component="main" maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
        CMP
      </Typography>
    </Container>
  );
}
