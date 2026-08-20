import { Box, Stack, Typography } from "@mui/material";
import Button from "./Button";

export default function Cta() {
  return (
    <Box component="section" sx={{ width: "100%", px: { xs: "16px", lg: "0px" }, py: "40px" }}>
      <Stack
        direction={{ xs: "column", lg: "row" }}
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          gap: "30px",
          width: "100%",
          maxWidth: "1200px",
          mx: "auto",
          px: { xs: "26px", lg: "50px" },
          py: { xs: "40px", lg: "50px" },
          borderRadius: "14px",
          border: "1px solid #262626",
          backgroundColor: "#1C1C1C",
        }}
      >
        <Stack sx={{ width: { xs: "100%", lg: "620px" } }}>
          <Typography sx={{ fontSize: { xs: "22px", lg: "26px" }, color: "#FFFFFF", fontWeight: 700 }}>
            Start your financial journey with{" "}
            <Box component="span" sx={{ color: "#CAFF33" }}>
              YourBank today!
            </Box>
          </Typography>

          <Typography sx={{ mt: "16px", fontSize: "12px", color: "#8F8F8F", lineHeight: 1.9 }}>
            Lorem ipsum dolor sit amet consectetur. Blandit odio semper risus pellentesque elit.
            Pellentesque eget ut imperdiet nulla penatibus. Nascetur viverra arcu sed amet cursus
            purus.
          </Typography>
        </Stack>

        <Button>Open Account</Button>
      </Stack>
    </Box>
  );
}
