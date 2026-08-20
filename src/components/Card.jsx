import { Stack, Typography } from "@mui/material";

// icon — иконкаи MUI, value — матни калони сабз (78%), title, text — ихтиёрӣ
export default function Card({ icon, value, title, text, center = true }) {
  const Icon = icon;

  return (
    <Stack
      sx={{
        alignItems: center ? "center" : "flex-start",
        justifyContent: "center",
        width: "100%",
        px: "24px",
        py: "28px",
        borderRadius: "12px",
        border: "1px solid #262626",
        backgroundColor: "#1C1C1C",
        transition: "border-color 0.25s",
        "&:hover": { borderColor: "#CAFF33" },
      }}
    >
      {icon && (
        <Stack
          sx={{
            alignItems: "center",
            justifyContent: "center",
            width: "44px",
            height: "44px",
            mb: "16px",
            borderRadius: "10px",
            backgroundColor: "#CAFF3320",
          }}
        >
          <Icon sx={{ fontSize: "22px", color: "#CAFF33" }} />
        </Stack>
      )}

      {value && (
        <Typography sx={{ mb: "10px", fontSize: "34px", color: "#CAFF33", fontWeight: 700 }}>
          {value}
        </Typography>
      )}

      <Typography
        sx={{
          fontSize: "14px",
          color: "#FFFFFF",
          fontWeight: 600,
          textAlign: center ? "center" : "left",
        }}
      >
        {title}
      </Typography>

      {text && (
        <Typography
          sx={{
            mt: "12px",
            fontSize: "12px",
            color: "#8F8F8F",
            lineHeight: 1.9,
            textAlign: center ? "center" : "left",
          }}
        >
          {text}
        </Typography>
      )}
    </Stack>
  );
}
