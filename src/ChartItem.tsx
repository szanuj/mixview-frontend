import Box from "@mui/material/Box";
import { PieChart } from "@mui/x-charts/PieChart";
import Typography from "@mui/material/Typography";
import { styled, useTheme } from "@mui/material/styles";
import { useMediaQuery, Stack } from "@mui/material";
import { DayData } from "./Types";
import { Emphasis } from "./Calculator";

const StyledChartItem = styled(Box)(() => ({
  minHeight: 250,
  flexGrow: 1,
}));

export default function ChartItem({
  label,
  data,
}: {
  label: string;
  data: DayData;
}) {
  const theme = useTheme();
  const isVertical = useMediaQuery(theme.breakpoints.down("lg"));
  const series =
    data?.summary?.mean.map((i) => ({
      id: i.fuel,
      value: Number(i.perc),
      label: i.fuel,
    })) ?? [];

  const myPalette = [
    "#4e79a7",
    "#f28e2c",
    "#e15759",
    "#76b7b2",
    "#59a14f",
    "#edc949",
    "#af7aa1",
    "#ff9da7",
    "#9c755f",
    "#bab0ab",
  ];

  return (
    <StyledChartItem>
      <Stack
        direction={isVertical ? "row" : "column"}
        sx={{ alignItems: "center" }}
      >
        <Typography color="textSecondary" sx={{ textAlign: "center", mx: 2 }}>
          {label}
        </Typography>
        <PieChart
          colors={myPalette}
          series={[
            {
              outerRadius: "75%",
              data: series,
              highlightScope: { fade: "global", highlight: "item" },
              faded: { innerRadius: 15, additionalRadius: -15, color: "gray" },
              valueFormatter: (item: { value: number }) => `${item.value}%`,
            },
          ]}
          hideLegend={true}
          width={300}
          height={300}
        />
        <Typography color="textSecondary" sx={{ textAlign: "center", mx: 2 }}>
          Average clean energy:{" "}
          <Emphasis>
            {Math.round(Number(data?.summary?.cleanperc) * 100) / 100} %
          </Emphasis>
        </Typography>
      </Stack>
    </StyledChartItem>
  );
}
