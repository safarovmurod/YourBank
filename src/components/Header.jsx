import { useState } from "react";
import { Box, Stack, Typography, IconButton, Drawer } from "@mui/material";
import { Menu, Close } from "@mui/icons-material";
import Button from "./Button";
import { menuList } from "../data/api";
import logo from "../assets/Logo.png";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => setIsOpen(!isOpen);

  const linkStyle = {
    fontSize: "13px",
    color: "#FFFFFF",
    cursor: "pointer",
    transition: "color 0.2s",
    "&:hover": { color: "#CAFF33" },
  };

  return (
    <Box component="header" sx={{ width: "100%", px: { xs: "16px", lg: "0px" }, py: "20px" }}>
      <Stack
        direction="row"
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          maxWidth: "1200px",
          mx: "auto",
        }}
      >
        <Stack direction="row" sx={{ alignItems: "center", gap: "10px" }}>
          <Box component="img" src={logo} alt="logo" />
        </Stack>

        <Stack
          direction="row"
          sx={{
            display: { xs: "none", lg: "flex" },
            alignItems: "center",
            gap: "8px",
            px: "10px",
            py: "8px",
            borderRadius: "30px",
            border: "1px solid #262626",
          }}
        >
          {menuList.map((item) => (
            <Typography key={item.id} sx={{ ...linkStyle, px: "18px", py: "6px" }}>
              {item.name}
            </Typography>
          ))}
        </Stack>

        <Stack
          direction="row"
          sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center", gap: "20px" }}
        >
          <Typography sx={linkStyle}>Sign Up</Typography>
          <Button>Login</Button>
        </Stack>

        <IconButton
          onClick={handleClick}
          sx={{ display: { xs: "flex", lg: "none" }, color: "#191919", backgroundColor: "#CAFF33" }}
        >
          <Menu sx={{ fontSize: "20px" }} />
        </IconButton>
      </Stack>

      <Drawer
        anchor="right"
        open={isOpen}
        onClose={handleClick}
        slotProps={{
          paper: { sx: { width: "260px", px: "24px", py: "24px", backgroundColor: "#191919" } },
        }}
      >
        <Stack direction="row" sx={{ justifyContent: "flex-end" }}>
          <IconButton onClick={handleClick} sx={{ color: "#FFFFFF" }}>
            <Close />
          </IconButton>
        </Stack>

        <Stack sx={{ gap: "22px", mt: "20px" }}>
          {menuList.map((item) => (
            <Typography key={item.id} onClick={handleClick} sx={{ ...linkStyle, fontSize: "15px" }}>
              {item.name}
            </Typography>
          ))}
          <Typography sx={{ ...linkStyle, fontSize: "15px" }}>Sign Up</Typography>
        </Stack>

        <Stack sx={{ mt: "24px" }}>
          <Button>Login</Button>
        </Stack>
      </Drawer>
    </Box>
  );
}
