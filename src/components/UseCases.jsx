import { Box, Stack, Typography } from "@mui/material";
import Section from "./Section";
import Card from "./Card";
import Button from "./Button";
import { personalList, businessList, personalStatList, businessStatList } from "../data/api";
import dots from "../assets/dots.png";

export default function UseCases() {
  const boxStyle = {
    flex: 1,
    width: "100%",
    px: { xs: "20px", lg: "26px" },
    py: "26px",
    borderRadius: "14px",
    border: "1px solid #262626",
    backgroundColor: "#1C1C1C",
  };

  const textStyle = { mt: "16px", fontSize: "12px", color: "#8F8F8F", lineHeight: 1.9 };

  return (
    <Section
      title="Use"
      titleGreen="Cases"
      text="At YourBank, we cater to the diverse needs of individuals and businesses alike, offering a wide range of financial solutions."
    >
      <Stack direction={{ xs: "column", lg: "row" }} sx={{ gap: "24px", width: "100%" }}>
        <Stack sx={boxStyle}>
          <Stack direction="row" sx={{ flexWrap: "wrap", gap: "16px" }}>
            {personalList.map((item) => (
              <Box key={item.id} sx={{ width: "calc(50% - 8px)" }}>
                <Card icon={item.icon} title={item.title} />
              </Box>
            ))}
          </Stack>
        </Stack>

        <Stack sx={{ flex: 1, width: "100%" }}>
          <Typography sx={{ fontSize: "20px", color: "#FFFFFF", fontWeight: 700 }}>
            For Individuals
          </Typography>

          <Typography sx={textStyle}>
            For individuals, our mortgage services pave the way to homeownership, and our flexible
            personal loans provide vital support during various life milestones. We also prioritize
            retirement planning, ensuring a financially secure future for our customers.
          </Typography>

          <Stack direction={{ xs: "column", lg: "row" }} sx={{ gap: "20px", mt: "30px" }}>
            {personalStatList.map((stat) => (
              <Stack key={stat.id} sx={{ flex: 1 }}>
                <Typography sx={{ fontSize: "30px", color: "#CAFF33", fontWeight: 700 }}>
                  {stat.value}
                </Typography>
                <Typography sx={{ mt: "8px", fontSize: "12px", color: "#8F8F8F", lineHeight: 1.6 }}>
                  {stat.title}
                </Typography>
              </Stack>
            ))}
          </Stack>

          <Stack sx={{ alignItems: "flex-start", mt: "30px" }}>
            <Button variant="outline">Learn More</Button>
          </Stack>
        </Stack>
      </Stack>

      <Stack direction={{ xs: "column", lg: "row" }} sx={{ gap: "24px", width: "100%", mt: "40px" }}>
        <Stack sx={{ flex: 1, width: "100%" }}>
          <Typography sx={{ fontSize: "20px", color: "#FFFFFF", fontWeight: 700 }}>
            For Business
          </Typography>

          <Typography sx={textStyle}>
            For businesses, we empower growth with working capital solutions that optimize cash
            flow, and our tailored financing options fuel business expansion. Whatever your
            financial aspirations, YourBank is committed to providing the right tools and support to
            achieve them.
          </Typography>

          <Stack direction={{ xs: "column", lg: "row" }} sx={{ gap: "20px", mt: "30px" }}>
            {businessStatList.map((stat) => (
              <Stack key={stat.id} sx={{ flex: 1 }}>
                <Typography sx={{ fontSize: "30px", color: "#CAFF33", fontWeight: 700 }}>
                  {stat.value}
                </Typography>
                <Typography sx={{ mt: "8px", fontSize: "12px", color: "#8F8F8F", lineHeight: 1.6 }}>
                  {stat.title}
                </Typography>
              </Stack>
            ))}
          </Stack>

          <Stack sx={{ alignItems: "flex-start", mt: "30px" }}>
            <Button variant="outline">Learn More</Button>
          </Stack>
        </Stack>

        <Stack sx={{ ...boxStyle, position: "relative", overflow: "hidden" }}>
          <Box
            component="img"
            src={dots}
            alt="dots"
            sx={{ position: "absolute", top: 0, right: 0, width: "160px", height: "auto", opacity: 0.5 }}
          />

          <Stack direction="row" sx={{ position: "relative", flexWrap: "wrap", gap: "16px" }}>
            {businessList.map((item) => (
              <Box key={item.id} sx={{ width: "calc(50% - 8px)" }}>
                <Card icon={item.icon} title={item.title} />
              </Box>
            ))}
          </Stack>
        </Stack>
      </Stack>
    </Section>
  );
}
