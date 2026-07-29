import { Box, Typography, Slider, Button, Divider, Stack } from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import { $api } from "./api";
import { SyntheticEvent, useState } from "react";
import { ChargeInfo } from "./Types";

export const Emphasis = styled("span")(() => {
  const theme = useTheme();
  return {
    color: theme.palette.primary.main,
    fontWeight: "bold",
  };
});

export default function Calculator() {
  const [value, setValue] = useState(6);
  const theme = useTheme();

  const { data, isLoading, refetch } = $api.useQuery(
    "get",
    "/charge/{duration}",
    {
      params: { path: { duration: value } },
    },
    {
      refetchOnWindowFocus: false,
      enabled: false,
    },
  );

  const info: ChargeInfo = data ?? null;
  const cleanperc = info ? Number(info.cleanperc) : null;

  function handleSubmit(event: SyntheticEvent<HTMLFormElement, SubmitEvent>) {
    event.preventDefault();
    refetch();
  }

  return (
    <Box sx={{ maxWidth: "72ch" }}>
      <Typography variant="h5" component="h2" sx={{ mb: 2 }}>
        Clean energy window calculator
      </Typography>
      <Typography color="textSecondary">
        Choose desired duration in hours and press Submit to calculate the best
        window for charging with clean energy.
      </Typography>
      <form onSubmit={handleSubmit}>
        <Stack direction="column">
          <Box sx={{ py: 4, px: 2 }}>
            <Slider
              onChange={(_e, v) => setValue(v)}
              defaultValue={6}
              step={1}
              marks={[
                { value: 1, label: 1 },
                { value: 2, label: 2 },
                { value: 3, label: 3 },
                { value: 4, label: 4 },
                { value: 5, label: 5 },
                { value: 6, label: 6 },
              ]}
              min={1}
              max={6}
            />
          </Box>
          <Button
            variant="contained"
            type="submit"
            sx={{ alignSelf: "flex-end" }}
          >
            Submit
          </Button>
        </Stack>
      </form>
      {info && !isLoading && cleanperc !== null && (
        <Stack direction="column" sx={{ color: theme.palette.text.secondary }}>
          <Divider sx={{ my: 4 }}></Divider>
          <Typography>Best charging window for given duration is:</Typography>
          <Typography>
            from <Emphasis>{new Date(info.from).toLocaleString()}</Emphasis>
          </Typography>
          <Typography>
            to{" "}
            <Emphasis color="textPrimary">
              {new Date(info.to).toLocaleString()}
            </Emphasis>
            .
          </Typography>
          <Typography>
            Average clean energy percentage in that period is{" "}
            <Emphasis>{Math.round(cleanperc * 100) / 100} %</Emphasis>.
          </Typography>
        </Stack>
      )}
    </Box>
  );
}
