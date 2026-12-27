import { api } from "../api";
const injectedRtkApi = api.injectEndpoints({
  endpoints: (build) => ({
    getRuns: build.query<GetRunsApiResponse, GetRunsApiArg>({
      query: () => ({ url: `/api/runs` }),
    }),
    createRun: build.mutation<CreateRunApiResponse, CreateRunApiArg>({
      query: (queryArg) => ({
        url: `/api/runs`,
        method: "POST",
        body: queryArg.runRequest,
      }),
    }),
    deleteRun: build.mutation<DeleteRunApiResponse, DeleteRunApiArg>({
      query: (queryArg) => ({
        url: `/api/runs/${queryArg.id}`,
        method: "DELETE",
      }),
    }),
    getRun: build.query<GetRunApiResponse, GetRunApiArg>({
      query: (queryArg) => ({ url: `/api/runs/${queryArg.id}` }),
    }),
    updateRun: build.mutation<UpdateRunApiResponse, UpdateRunApiArg>({
      query: (queryArg) => ({
        url: `/api/runs/${queryArg.id}`,
        method: "PUT",
        body: queryArg.runRequest,
      }),
    }),
  }),
  overrideExisting: false,
});
export { injectedRtkApi as runGeneratedApi };
export type GetRunsApiResponse = /** status 200 List of runs */ RunDto[];
export type GetRunsApiArg = void;
export type CreateRunApiResponse = /** status 201 Run created */ RunDto;
export type CreateRunApiArg = {
  runRequest: RunRequest;
};
export type DeleteRunApiResponse = unknown;
export type DeleteRunApiArg = {
  id: string;
};
export type GetRunApiResponse = /** status 200 Run found */ RunDto;
export type GetRunApiArg = {
  id: string;
};
export type UpdateRunApiResponse = /** status 200 Run updated */ RunDto;
export type UpdateRunApiArg = {
  id: string;
  runRequest: RunRequest;
};
export type RunDto = {
  /** Distance in kilometers */
  distanceKm: number;
  /** Generated identifier */
  id: string;
  /** Meeting point */
  location: string;
  /** Maximum number of participants */
  maxParticipants: number;
  /** Start date and time, in UTC */
  startTime: string;
  /** Name of the run */
  title: string;
};
export type ProblemDetail = {
  detail?: string;
  instance?: string;
  properties?: {
    [key: string]: any;
  };
  status?: number;
  title?: string;
  type?: string;
};
export type RunRequest = {
  /** Distance in kilometers, up to 999.99 with at most 2 decimals */
  distanceKm: number;
  /** Meeting point */
  location: string;
  /** Maximum number of participants */
  maxParticipants: number;
  /** Start date and time, with its UTC offset */
  startTime: string;
  /** Name of the run */
  title: string;
};
export const {
  useGetRunsQuery,
  useCreateRunMutation,
  useDeleteRunMutation,
  useGetRunQuery,
  useUpdateRunMutation,
} = injectedRtkApi;
