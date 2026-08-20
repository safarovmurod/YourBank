import { useState } from "react";
import { Stack, Typography, IconButton } from "@mui/material";
import { FormatQuote, ArrowBack, ArrowForward } from "@mui/icons-material";
import Section from "./Section";
import Button from "./Button";
import { reviewList } from "../data/api";

export default function Testimonials() {
  const [tab, setTab] = useState("individuals");
  const [activeId, setActiveId] = useState(reviewList[1].id);

  const handleTab = (name) => setTab(name);

  const place = reviewList.findIndex((review) => review.id === activeId);
  const prevReview = place === 0 ? reviewList[reviewList.length - 1] : reviewList[place - 1];
  const nextReview = place === reviewList.length - 1 ? reviewList[0] : reviewList[place + 1];

  const handlePrev = () => setActiveId(prevReview.id);
  const handleNext = () => setActiveId(nextReview.id);

  return (
    <Section
      title="Our"
      titleGreen="Testimonials"
      text="Discover how YourBank has transformed lives with innovative digital solutions and personalized customer service. See why our clients trust us for a secure and prosperous financial journey"
    >
      <Stack direction="row" sx={{ justifyContent: { xs: "flex-start", lg: "flex-end" }, gap: "10px", mt: "-70px", mb: "50px" }}>
        <Button
          variant={tab === "individuals" ? "filled" : "outline"}
          onClick={() => handleTab("individuals")}
        >
          For Individuals
        </Button>
        <Button
          variant={tab === "business" ? "filled" : "outline"}
          onClick={() => handleTab("business")}
        >
          For Businesses
        </Button>
      </Stack>

      <Stack direction="row" sx={{ alignItems: "center", gap: "20px", width: "100%" }}>
        <IconButton
          onClick={handlePrev}
          sx={{ display: { xs: "none", lg: "flex" }, color: "#CAFF33", border: "1px solid #262626" }}
        >
          <ArrowBack sx={{ fontSize: "18px" }} />
        </IconButton>

        <Stack direction={{ xs: "column", lg: "row" }} sx={{ gap: "30px", flex: 1 }}>
          {reviewList.map((review) => (
            <Stack
              key={review.id}
              onClick={() => setActiveId(review.id)}
              sx={{
                alignItems: "center",
                flex: 1,
                cursor: "pointer",
                opacity: review.id === activeId ? 1 : 0.35,
                transition: "opacity 0.3s",
              }}
            >
              <FormatQuote sx={{ fontSize: "34px", color: "#CAFF33" }} />

              <Typography
                sx={{ mt: "18px", fontSize: "13px", color: "#FFFFFF", lineHeight: 1.9, textAlign: "center" }}
              >
                {review.text}
              </Typography>

              <Typography sx={{ mt: "22px", fontSize: "14px", color: "#CAFF33", fontWeight: 600 }}>
                {review.name}
              </Typography>
            </Stack>
          ))}
        </Stack>

        <IconButton
          onClick={handleNext}
          sx={{ display: { xs: "none", lg: "flex" }, color: "#CAFF33", border: "1px solid #262626" }}
        >
          <ArrowForward sx={{ fontSize: "18px" }} />
        </IconButton>
      </Stack>
    </Section>
  );
}
