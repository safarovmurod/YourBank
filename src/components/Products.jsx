import { useState } from "react";
import { Stack } from "@mui/material";
import Section from "./Section";
import Card from "./Card";
import Button from "./Button";
import { productList } from "../data/api";

export default function Products() {
  const [tab, setTab] = useState("individuals");

  const handleTab = (name) => setTab(name);

  return (
    <Section
      title="Our"
      titleGreen="Products"
      text="Discover a range of comprehensive and customizable banking products at YourBank, designed to suit your unique financial needs and aspirations"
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

      <Stack direction={{ xs: "column", lg: "row" }} sx={{ gap: "24px", width: "100%" }}>
        {productList.map((product) => (
          <Card
            key={product.id}
            icon={product.icon}
            title={product.title}
            text={product.text}
          />
        ))}
      </Stack>
    </Section>
  );
}
