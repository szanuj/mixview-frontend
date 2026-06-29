import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import ChartItem from "./ChartItem";
import { useMediaQuery } from "@mui/material";
import { DayData } from "./Types";
import { $api } from "./api";
import Calculator from "./Calculator";

const Grouper = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(2),
  borderRadius: 24,
}));

export default function App() {
  const theme = createTheme({
    palette: {
      mode: "dark",
    },
  });
  const isVertical = useMediaQuery(theme.breakpoints.down("lg"));

  const { data } = $api.useQuery("get", "/");
  const skelData: DayData = {
    data: [],
    summary: {
      cleanperc: 0,
      mean: [
        {
          fuel: "all",
          perc: 100,
        },
      ],
    },
  };
  const dayDatas: DayData[] = data ?? Array(3).fill(skelData);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <main>
        <Container maxWidth="xl">
          <Stack direction="column">
            <Box sx={{ marginBlockStart: 4, marginBlockEnd: 2 }}>
              <Typography
                variant="h4"
                component="h1"
                sx={{ fontWeight: "bold" }}
              >
                UK Energy Mix Viewer
              </Typography>
            </Box>
            <Grouper sx={{ my: 2, py: 4 }}>
              <Stack
                direction={isVertical ? "column" : "row"}
                divider={
                  <Divider
                    orientation={isVertical ? "horizontal" : "vertical"}
                    flexItem
                  />
                }
                spacing={2}
                sx={{ flexWrap: "nowrap" }}
              >
                <ChartItem
                  label="Today"
                  data={dayDatas[0] ?? skelData}
                ></ChartItem>
                <ChartItem
                  label="Tomorrow"
                  data={dayDatas[1] ?? skelData}
                ></ChartItem>
                <ChartItem
                  label="Day After"
                  data={dayDatas[2] ?? skelData}
                ></ChartItem>
              </Stack>
            </Grouper>
            <Grouper sx={{ my: 2, p: 4 }}>
              <Stack direction="row" sx={{ justifyContent: "center" }}>
                <Calculator />
              </Stack>
            </Grouper>
          </Stack>
        </Container>
      </main>
    </ThemeProvider>
  );
}
