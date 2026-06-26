import Box from "@mui/material/Box";
import { PieChart } from "@mui/x-charts/PieChart";
import Typography from "@mui/material/Typography";
import { styled, useTheme } from "@mui/material/styles";
import { useMediaQuery, Stack } from "@mui/material";

const StyledChartItem = styled(Box)(() => ({
  minHeight: 250,
  flexGrow: 1,
}));

export default function ChartItem({ label }: { label: string }) {
  const theme = useTheme();
  const isVertical = useMediaQuery(theme.breakpoints.down("lg"));

  return (
    <StyledChartItem>
      <Typography sx={{ textAlign: "center", marginBlockStart: 2 }}>
        {label}
      </Typography>
      <Stack direction={isVertical ? "row" : "column"}>
        <PieChart
          margin={2}
          series={[
            {
              outerRadius: "75%",
              data: [
                { id: 0, value: 10, label: "series A" },
                { id: 1, value: 15, label: "series B" },
                { id: 2, value: 20, label: "series C" },
              ],
              highlightScope: { fade: "global", highlight: "item" },
              faded: { innerRadius: 15, additionalRadius: -15, color: "gray" },
              valueFormatter: (item: { value: number }) => `${item.value}%`,
            },
          ]}
          width={300}
          height={300}
        />
      </Stack>
    </StyledChartItem>
  );
}
