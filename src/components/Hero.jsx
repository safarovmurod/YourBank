import { Box, Stack, Typography } from "@mui/material";
import { CheckCircle } from "@mui/icons-material";
import Button from "./Button";
import ExchangeCard from "./ExchangeCard";
import arrows from "../assets/arrows.png";

export default function Hero() {
  return (
    <Box component="section" sx={{ width: "100%", px: { xs: "16px", lg: "0px" }, py: "50px" }}>
      <Stack
        direction={{ xs: "column", lg: "row" }}
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          gap: { xs: "60px", lg: "40px" },
          width: "100%",
          maxWidth: "1200px",
          mx: "auto",
        }}
      >
        <Stack sx={{ width: { xs: "100%", lg: "520px" } }}>
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              gap: "8px",
              width: "fit-content",
              px: "14px",
              py: "8px",
              borderRadius: "30px",
              border: "1px solid #262626",
              backgroundColor: "#1C1C1C",
            }}
          >
            <CheckCircle sx={{ fontSize: "15px", color: "#CAFF33" }} />
            <Typography sx={{ fontSize: "11px", color: "#FFFFFF" }}>
              No LLC Required, No Credit Check.
            </Typography>
          </Stack>

          <Typography
            component="h1"
            sx={{
              mt: "24px",
              fontSize: { xs: "30px", lg: "40px" },
              color: "#FFFFFF",
              fontWeight: 700,
              lineHeight: 1.3,
            }}
          >
            Welcome to YourBank Empowering Your{" "}
            <Box component="span" sx={{ color: "#CAFF33" }}>
              Financial Journey
            </Box>
          </Typography>

          <Typography sx={{ mt: "20px", fontSize: "13px", color: "#8F8F8F", lineHeight: 1.9 }}>
            At YourBank, our mission is to provide comprehensive banking solutions that empower
            individuals and businesses to achieve their financial goals. We are committed to
            delivering personalized and innovative services that prioritize our customers' needs.
          </Typography>

          <Stack sx={{ alignItems: "flex-start", mt: "30px" }}>
            <Button>Open Account</Button>
          </Stack>
        </Stack>

        <Box sx={{ position: "relative", width: { xs: "100%", lg: "460px" } }}>
          <Box
            component="img"
            src={arrows}
            alt="arrows"
            sx={{
              display: { xs: "none", lg: "block" },
              position: "absolute",
              top: "-30px",
              right: "-70px",
              width: "260px",
              height: "auto",
              opacity: 0.7,
            }}
          />

          <Stack sx={{ position: "relative", alignItems: "center" }}>
            <ExchangeCard />

            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                gap: "12px",
                mt: "26px",
                px: "18px",
                py: "10px",
                borderRadius: "30px",
                border: "1px solid #262626",
                backgroundColor: "#1C1C1C",
              }}
            >
              <Typography sx={{ fontSize: "11px", color: "#8F8F8F" }}>Supported Currency</Typography>
              {["$", "€", "₹", "₿"].map((sign) => (
                <Stack
                  key={sign}
                  sx={{
                    alignItems: "center",
                    justifyContent: "center",
                    width: "22px",
                    height: "22px",
                    borderRadius: "50%",
                    backgroundColor: "#CAFF33",
                  }}
                >
                  <Typography sx={{ fontSize: "11px", color: "#191919", fontWeight: 700 }}>
                    {sign}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
}
