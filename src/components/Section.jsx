import { Box, Stack, Typography } from "@mui/material";

// title — матни сафед, titleGreen — матни сабз, text — абзаци зери сарлавҳа
export default function Section({ title, titleGreen, text, children }) {
  return (
    <Box component="section" sx={{ width: "100%", px: { xs: "16px", lg: "0px" }, py: "60px" }}>
      <Box sx={{ width: "100%", maxWidth: "1200px", mx: "auto" }}>
        <Typography
          component="h2"
          sx={{ fontSize: { xs: "26px", lg: "34px" }, color: "#FFFFFF", fontWeight: 700 }}
        >
          {title} <Box component="span" sx={{ color: "#CAFF33" }}>{titleGreen}</Box>
        </Typography>

        {text && (
          <Typography
            sx={{
              width: { xs: "100%", lg: "560px" },
              mt: "14px",
              fontSize: "13px",
              color: "#8F8F8F",
              lineHeight: 1.8,
            }}
          >
            {text}
          </Typography>
        )}

        <Stack sx={{ width: "100%", mt: "40px" }}>{children}</Stack>
      </Box>
    </Box>
  );
}
