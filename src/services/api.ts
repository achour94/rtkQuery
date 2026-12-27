import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Single API slice for the app. Add endpoints here, or from feature files
// with `api.injectEndpoints(...)`.
export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/' }),
  tagTypes: ['Run'],
  endpoints: () => ({}),
})
