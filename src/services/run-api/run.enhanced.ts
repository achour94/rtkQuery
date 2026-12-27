import { runGeneratedApi } from "./run.generated.ts";

export const runApi = runGeneratedApi.enhanceEndpoints({
  endpoints: {
    getRuns: {
      providesTags: (result) => [
        { type: "Run", id: "LIST" },
        ...(result ?? []).map(({ id }) => ({
          type: "Run" as const,
          id,
        })),
      ],
    },

    getRun: {
      providesTags: (_result, _error, { id }) => [{ type: "Run", id }],
    },

    createRun: {
      invalidatesTags: (_result, error) =>
        error ? [] : [{ type: "Run", id: "LIST" }],
    },

    updateRun: {
      invalidatesTags: (_result, error, { id }) =>
        error
          ? []
          : [
              { type: "Run", id },
              { type: "Run", id: "LIST" },
            ],
    },

    deleteRun: {
      invalidatesTags: (_result, error, { id }) =>
        error
          ? []
          : [
              { type: "Run", id },
              { type: "Run", id: "LIST" },
            ],
    },
  },
});
