import { Box, Stack, Typography, IconButton } from "@mui/material";
import { Email, Phone, Place, Facebook, Twitter, LinkedIn } from "@mui/icons-material";
import { menuList } from "../data/api";
import logo from "../assets/Logo.png";

export default function Footer() {
  const linkStyle = {
    fontSize: "13px",
    color: "#FFFFFF",
    cursor: "pointer",
    transition: "color 0.2s",
    "&:hover": { color: "#CAFF33" },
  };

  const contactStyle = { alignItems: "center", gap: "8px" };

  const socialStyle = {
    width: "34px",
    height: "34px",
    backgroundColor: "#CAFF33",
    color: "#191919",
    "&:hover": { backgroundColor: "#B8EB2A" },
  };

  return (
    <Box component="footer" sx={{ width: "100%", px: { xs: "16px", lg: "0px" }, pt: "60px" }}>
      <Stack sx={{ alignItems: "center", width: "100%", maxWidth: "1200px", mx: "auto" }}>
        <Stack direction="row" sx={{ alignItems: "center", gap: "10px" }}>
          <Box component="img" src={logo} alt="logo"  />
        </Stack>

        <Stack direction="row" sx={{ gap: "26px", mt: "26px" }}>
          {menuList.map((item) => (
            <Typography key={item.id} sx={linkStyle}>
              {item.name}
            </Typography>
          ))}
        </Stack>

        <Stack
          direction={{ xs: "column", lg: "row" }}
          sx={{
            alignItems: "center",
            gap: "30px",
            width: "100%",
            mt: "30px",
            pt: "30px",
            justifyContent: "center",
            borderTop: "1px solid #262626",
          }}
        >
          <Stack direction="row" sx={contactStyle}>
            <Email sx={{ fontSize: "16px", color: "#CAFF33" }} />
            <Typography sx={{ fontSize: "12px", color: "#FFFFFF" }}>hello@skillbirdge.com</Typography>
          </Stack>

          <Stack direction="row" sx={contactStyle}>
            <Phone sx={{ fontSize: "16px", color: "#CAFF33" }} />
            <Typography sx={{ fontSize: "12px", color: "#FFFFFF" }}>+91 91813 23 2309</Typography>
          </Stack>

          <Stack direction="row" sx={contactStyle}>
            <Place sx={{ fontSize: "16px", color: "#CAFF33" }} />
            <Typography sx={{ fontSize: "12px", color: "#FFFFFF" }}>Somewhere in the World</Typography>
          </Stack>
        </Stack>

        <Stack
          direction={{ xs: "column", lg: "row" }}
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
            width: "100%",
            mt: "30px",
            py: "26px",
            borderTop: "1px solid #262626",
          }}
        >
          <Stack direction="row" sx={{ gap: "12px" }}>
            <IconButton sx={socialStyle}>
              <Facebook sx={{ fontSize: "18px" }} />
            </IconButton>
            <IconButton sx={socialStyle}>
              <Twitter sx={{ fontSize: "18px" }} />
            </IconButton>
            <IconButton sx={socialStyle}>
              <LinkedIn sx={{ fontSize: "18px" }} />
            </IconButton>
          </Stack>

          <Typography sx={{ fontSize: "12px", color: "#8F8F8F" }}>
            YourBank All Rights Reserved
          </Typography>

          <Stack direction="row" sx={{ gap: "16px" }}>
            <Typography sx={{ ...linkStyle, fontSize: "12px", color: "#8F8F8F" }}>
              Privacy Policy
            </Typography>
            <Typography sx={{ ...linkStyle, fontSize: "12px", color: "#8F8F8F" }}>
              Terms of Service
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
}
