import { runApi } from "./run.enhanced.ts";

export { runApi };

export const {
  useGetRunsQuery,
  useGetRunQuery,
  useLazyGetRunQuery,
  useCreateRunMutation,
  useUpdateRunMutation,
  useDeleteRunMutation,
} = runApi;

export type { RunDto, RunRequest } from "./run.generated.ts";
