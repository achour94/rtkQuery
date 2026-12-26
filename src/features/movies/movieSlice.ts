import {
  createSelector,
  createSlice,
  nanoid,
  type PayloadAction,
} from '@reduxjs/toolkit'

export interface Movie {
  id: string
  name: string
  inBasket: boolean
  isLiked: boolean
}

export interface MovieState {
  movies: Movie[]
  /** Ids of the liked movies, in the order they were liked. */
  likedMovies: string[]
  /** Ids of the movies in the basket, in the order they were added. */
  basket: string[]
}

const createMovie = (name: string, id: string = nanoid()): Movie => ({
  id,
  name,
  inBasket: false,
  isLiked: false,
})

const initialState: MovieState = {
  movies: [
    createMovie('Spirited Away', 'spirited-away'),
    createMovie('The Grand Budapest Hotel', 'the-grand-budapest-hotel'),
    createMovie('Alien', 'alien'),
    createMovie('In the Mood for Love', 'in-the-mood-for-love'),
    createMovie('Back to the Future', 'back-to-the-future'),
  ],
  likedMovies: [],
  basket: [],
}

// `isLiked` / `inBasket` and the id lists describe the same fact, so every
// change goes through a reducer that updates both together.
const movieSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    addMovie: {
      // Reducers must be pure: the random id is generated in `prepare`.
      prepare: (name: string) => ({ payload: createMovie(name.trim()) }),
      reducer: (state, action: PayloadAction<Movie>) => {
        state.movies.unshift(action.payload)
      },
    },
    /** Toggles: adds the movie to the basket, or removes it if already there. */
    addToBasket: (state, action: PayloadAction<string>) => {
      const movie = state.movies.find(({ id }) => id === action.payload)
      if (!movie) return

      movie.inBasket = !movie.inBasket
      if (movie.inBasket) {
        state.basket.push(movie.id)
      } else {
        state.basket = state.basket.filter((id) => id !== movie.id)
      }
    },
    /** Toggles: likes the movie, or unlikes it if already liked. */
    addToLikedMovies: (state, action: PayloadAction<string>) => {
      const movie = state.movies.find(({ id }) => id === action.payload)
      if (!movie) return

      movie.isLiked = !movie.isLiked
      if (movie.isLiked) {
        state.likedMovies.push(movie.id)
      } else {
        state.likedMovies = state.likedMovies.filter((id) => id !== movie.id)
      }
    },
  },
  selectors: {
    selectMovies: (state) => state.movies,
    // Memoized: they build new arrays, which would otherwise cause a re-render
    // after every dispatched action.
    selectLikedMovies: createSelector(
      [
        (state: MovieState) => state.movies,
        (state: MovieState) => state.likedMovies,
      ],
      pickMoviesByIds,
    ),
    selectBasketMovies: createSelector(
      [
        (state: MovieState) => state.movies,
        (state: MovieState) => state.basket,
      ],
      pickMoviesByIds,
    ),
  },
})

function pickMoviesByIds(movies: Movie[], ids: string[]): Movie[] {
  const moviesById = new Map(movies.map((movie) => [movie.id, movie]))
  return ids.flatMap((id) => moviesById.get(id) ?? [])
}

export const { addMovie, addToBasket, addToLikedMovies } = movieSlice.actions
export const { selectMovies, selectLikedMovies, selectBasketMovies } =
  movieSlice.selectors
export default movieSlice.reducer
