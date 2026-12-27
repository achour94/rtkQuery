import { memo } from "react";
import Typography from "@mui/material/Typography";
import { useGetRunsQuery } from "../../services/run-api/index.ts";

export const RunCounter = memo(function RunCounter() {
  const { count } = useGetRunsQuery(undefined, {
    selectFromResult: ({ data }) => ({
      count: data?.length,
    }),
  });

  console.count("RunCounter render");

  return (
    <Typography color="text.secondary">Total runs: {count ?? "—"}</Typography>
  );
});
