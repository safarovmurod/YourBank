import { Button as MuiButton } from "@mui/material";

// variant: "filled" — сабзи пур,  "outline" — фақат ҳошия
export default function Button({ variant = "filled", children, ...others }) {
  const filledStyle = {
    backgroundColor: "#CAFF33",
    color: "#191919",
    "&:hover": { backgroundColor: "#B8EB2A" },
  };

  const outlineStyle = {
    backgroundColor: "transparent",
    color: "#CAFF33",
    border: "1px solid #CAFF33",
    "&:hover": { backgroundColor: "#CAFF3315" },
  };

  return (
    <MuiButton
      sx={{
        px: "26px",
        py: "10px",
        borderRadius: "30px",
        fontSize: "13px",
        fontWeight: 600,
        textTransform: "none",
        whiteSpace: "nowrap",
        ...(variant === "filled" ? filledStyle : outlineStyle),
      }}
      {...others}
    >
      {children}
    </MuiButton>
  );
}
