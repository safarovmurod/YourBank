import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import Button from "./Button";
import Section from "./Section";
import { faqList } from "../data/api";

export default function Faq() {
  const [openId, setOpenId] = useState(1);

  // ба ҳамонаш дубора пахш кардӣ — пӯшида мешавад
  const handleOpen = (id) => setOpenId(openId === id ? 0 : id);

  return (
    <Section
      title="Frequently"
      titleGreen="Asked Questions"
      text="Still have any questions? Contact our Team via support@yourbank.com"
    >
      <Stack direction="row" sx={{ flexWrap: "wrap", gap: "24px", width: "100%" }}>
        {faqList.map((faq) => (
          <Stack
            key={faq.id}
            onClick={() => handleOpen(faq.id)}
            sx={{
              width: { xs: "100%", lg: "calc(50% - 12px)" },
              px: "26px",
              py: "26px",
              borderRadius: "12px",
              border: "1px solid #262626",
              backgroundColor: "#1C1C1C",
              cursor: "pointer",
              transition: "border-color 0.25s",
              "&:hover": { borderColor: "#CAFF33" },
            }}
          >
            <Typography sx={{ fontSize: "14px", color: "#FFFFFF", fontWeight: 600 }}>
              {faq.title}
            </Typography>

            {faq.id === openId && (
              <Typography sx={{ mt: "18px", fontSize: "12px", color: "#8F8F8F", lineHeight: 1.9 }}>
                {faq.text}
              </Typography>
            )}
          </Stack>
        ))}
      </Stack>

      <Stack sx={{ alignItems: "center", mt: "40px" }}>
        <Button variant="outline">Load All FAQ's</Button>
      </Stack>
    </Section>
  );
}
