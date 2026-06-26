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
import { useMediaQuery, useTheme } from "@mui/material";

const Grouper = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.secondary,
  borderRadius: 24,
}));

const darkTheme = createTheme({
  palette: {
    mode: "dark",
  },
});

export default function App() {
  const theme = useTheme();
  const isVertical = useMediaQuery(theme.breakpoints.down("lg"));

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <main>
        <Container maxWidth="xl">
          <Box sx={{ marginBlockStart: 8, marginBlockEnd: 4 }}>
            <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
              UK Energy Mix
            </Typography>
          </Box>
          <Grouper>
            <Stack
              direction={isVertical ? "column" : "row"}
              divider={
                <Divider
                  orientation={isVertical ? "horizontal" : "vertical"}
                  flexItem
                />
              }
              spacing={2}
              sx={{ flexWrap: "wrap" }}
            >
              <ChartItem label="Today"></ChartItem>
              <ChartItem label="Tomorrow"></ChartItem>
              <ChartItem label="Day After"></ChartItem>
            </Stack>
          </Grouper>
        </Container>
      </main>
    </ThemeProvider>
  );
}
