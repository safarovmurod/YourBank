import { Box, Stack, Typography } from "@mui/material";
import { SwapHoriz } from "@mui/icons-material";
import Button from "./Button";
import { transactionList, currencyList } from "../data/api";

export default function ExchangeCard() {
  return (
    <Box sx={{ position: "relative", width: "100%", maxWidth: "420px" }}>
      <Stack
        direction="row"
        sx={{
          position: "absolute",
          top: "-22px",
          left: "-14px",
          alignItems: "center",
          gap: "10px",
          px: "14px",
          py: "8px",
          borderRadius: "10px",
          backgroundColor: "#1C1C1C",
          border: "1px solid #262626",
        }}
      >
        <Stack
          sx={{
            alignItems: "center",
            justifyContent: "center",
            width: "26px",
            height: "26px",
            borderRadius: "50%",
            backgroundColor: "#CAFF33",
          }}
        >
          <SwapHoriz sx={{ fontSize: "16px", color: "#191919" }} />
        </Stack>
        <Stack>
          <Typography sx={{ fontSize: "12px", color: "#FFFFFF", fontWeight: 600 }}>
            + $5000,00
          </Typography>
          <Typography sx={{ fontSize: "10px", color: "#8F8F8F" }}>Monthly Income</Typography>
        </Stack>
      </Stack>

      <Stack
        sx={{
          width: "100%",
          px: "24px",
          py: "30px",
          borderRadius: "14px",
          border: "1px solid #262626",
          backgroundColor: "#1C1C1C",
        }}
      >
        <Typography sx={{ fontSize: "14px", color: "#FFFFFF", fontWeight: 600 }}>
          Your Transactions
        </Typography>

        <Stack sx={{ gap: "18px", mt: "20px" }}>
          {transactionList.map((item) => (
            <Stack
              key={item.id}
              direction="row"
              sx={{ alignItems: "center", justifyContent: "space-between", opacity: item.faded ? 0.4 : 1 }}
            >
              <Stack direction="row" sx={{ alignItems: "center", gap: "12px" }}>
                <Stack
                  sx={{
                    alignItems: "center",
                    justifyContent: "center",
                    width: "30px",
                    height: "30px",
                    borderRadius: "50%",
                    backgroundColor: "#CAFF33",
                  }}
                >
                  <SwapHoriz sx={{ fontSize: "16px", color: "#191919" }} />
                </Stack>
                <Stack>
                  <Typography sx={{ fontSize: "10px", color: "#8F8F8F" }}>Transaction</Typography>
                  <Typography sx={{ fontSize: "13px", color: "#FFFFFF", fontWeight: 600 }}>
                    {item.name}
                  </Typography>
                </Stack>
              </Stack>

              <Typography sx={{ fontSize: "13px", color: "#FFFFFF", fontWeight: 600 }}>
                {item.price}
              </Typography>
            </Stack>
          ))}
        </Stack>

        <Typography sx={{ mt: "30px", fontSize: "14px", color: "#FFFFFF", fontWeight: 600 }}>
          Money Exchange
        </Typography>

        <Stack direction="row" sx={{ gap: "20px", mt: "18px" }}>
          {currencyList.map((item) => (
            <Stack key={item.id} sx={{ flex: 1 }}>
              <Stack direction="row" sx={{ alignItems: "center", gap: "10px" }}>
                <Stack
                  sx={{
                    alignItems: "center",
                    justifyContent: "center",
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    backgroundColor: "#CAFF3320",
                  }}
                >
                  <Typography sx={{ fontSize: "9px", color: "#CAFF33", fontWeight: 700 }}>
                    {item.flag}
                  </Typography>
                </Stack>
                <Typography sx={{ fontSize: "13px", color: "#FFFFFF", fontWeight: 600 }}>
                  {item.name}
                </Typography>
              </Stack>

              <Typography sx={{ mt: "8px", fontSize: "10px", color: "#8F8F8F" }}>
                {item.full}
              </Typography>
              <Typography sx={{ mt: "16px", fontSize: "14px", color: "#FFFFFF" }}>
                {item.value}
              </Typography>
            </Stack>
          ))}
        </Stack>

        <Stack sx={{ mt: "24px" }}>
          <Button variant="outline">Exchange</Button>
        </Stack>
      </Stack>
    </Box>
  );
}
