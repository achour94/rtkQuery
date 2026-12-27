import { api } from "./api.ts";
import type { RunDto, RunRequest } from "./run.types.ts";

export const runApi = api.injectEndpoints({
  endpoints: (build) => ({
    getRuns: build.query<RunDto[], void>({
      query: () => "/api/runs",
    }),

    getRun: build.query<RunDto, { id: string }>({
      query: ({ id }) => `/api/runs/${id}`,
    }),

    createRun: build.mutation<RunDto, { runRequest: RunRequest }>({
      query: ({ runRequest }) => ({
        url: "/api/runs",
        method: "POST",
        body: runRequest,
      }),
    }),

    updateRun: build.mutation<RunDto, { id: string; runRequest: RunRequest }>({
      query: ({ id, runRequest }) => ({
        url: `/api/runs/${id}`,
        method: "PUT",
        body: runRequest,
      }),
    }),

    deleteRun: build.mutation<void, { id: string }>({
      query: ({ id }) => ({
        url: `/api/runs/${id}`,
        method: "DELETE",
      }),
    }),
  }),

  overrideExisting: false,
});

export const {
  useGetRunsQuery,
  useGetRunQuery,
  useLazyGetRunQuery,
  useCreateRunMutation,
  useUpdateRunMutation,
  useDeleteRunMutation,
} = runApi;
