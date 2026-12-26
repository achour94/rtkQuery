import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import moviesReducer from '../features/movies/movieSlice.ts'
import { api } from '../services/api.ts'

export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    [api.reducerPath]: api.reducer,
  },
  // Required for RTK Query caching, invalidation and polling.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
})

// Enables `refetchOnFocus` and `refetchOnReconnect`.
setupListeners(store.dispatch)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
