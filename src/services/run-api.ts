import { api } from "./api.ts";
import type { RunDto, RunRequest } from "./run.types.ts";

export const runApi = api.injectEndpoints({
  endpoints: (build) => ({
    getRuns: build.query<RunDto[], void>({
      query: () => "/api/runs",
      providesTags: (result) => [
        { type: "Run", id: "LIST" },
        ...(result ?? []).map(({ id }) => ({
          type: "Run" as const,
          id,
        })),
      ],
    }),

    getRun: build.query<RunDto, { id: string }>({
      query: ({ id }) => `/api/runs/${id}`,
      providesTags: (_result, _error, { id }) => [{ type: "Run", id }],
    }),

    createRun: build.mutation<RunDto, { runRequest: RunRequest }>({
      query: ({ runRequest }) => ({
        url: "/api/runs",
        method: "POST",
        body: runRequest,
      }),
      invalidatesTags: (_result, error) =>
        error ? [] : [{ type: "Run", id: "LIST" }],
    }),

    updateRun: build.mutation<RunDto, { id: string; runRequest: RunRequest }>({
      query: ({ id, runRequest }) => ({
        url: `/api/runs/${id}`,
        method: "PUT",
        body: runRequest,
      }),
      invalidatesTags: (_result, error, { id }) =>
        error
          ? []
          : [
              { type: "Run", id },
              { type: "Run", id: "LIST" },
            ],
    }),

    deleteRun: build.mutation<void, { id: string }>({
      query: ({ id }) => ({
        url: `/api/runs/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, error, { id }) =>
        error
          ? []
          : [
              { type: "Run", id },
              { type: "Run", id: "LIST" },
            ],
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
