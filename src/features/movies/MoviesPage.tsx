import { useState } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import { useAppSelector } from '../../app/hooks.ts'
import { AddMovieForm } from './AddMovieForm.tsx'
import { MovieSpine } from './MovieSpine.tsx'
import {
  selectBasketMovies,
  selectLikedMovies,
  selectMovies,
} from './movieSlice.ts'

type MovieFilter = 'all' | 'liked' | 'basket'

const EMPTY_MESSAGES: Record<MovieFilter, string> = {
  all: 'Your list is empty. Add your first movie above.',
  liked: 'No liked movies yet. Select the heart on a movie to see it here.',
  basket:
    'Your basket is empty. Select the basket on a movie to see it here.',
}

export function MoviesPage() {
  // Only this page needs the filter, so it stays in local state.
  const [filter, setFilter] = useState<MovieFilter>('all')
  const moviesByFilter = {
    all: useAppSelector(selectMovies),
    liked: useAppSelector(selectLikedMovies),
    basket: useAppSelector(selectBasketMovies),
  }
  const visibleMovies = moviesByFilter[filter]

  return (
    <Container component="main" maxWidth="sm" sx={{ py: { xs: 4, sm: 8 } }}>
      <Stack spacing={4}>
        <Typography variant="h1">Movies</Typography>

        <AddMovieForm onAdded={() => setFilter('all')} />

        <Box>
          <ToggleButtonGroup
            exclusive
            size="small"
            value={filter}
            aria-label="Show movies"
            // MUI sends null when the selected button is clicked again.
            onChange={(_event, next: MovieFilter | null) => {
              if (next) setFilter(next)
            }}
            sx={{ mb: 2 }}
          >
            <ToggleButton value="all">
              All ({moviesByFilter.all.length})
            </ToggleButton>
            <ToggleButton value="liked">
              Liked ({moviesByFilter.liked.length})
            </ToggleButton>
            <ToggleButton value="basket">
              Basket ({moviesByFilter.basket.length})
            </ToggleButton>
          </ToggleButtonGroup>

          {visibleMovies.length > 0 ? (
            <Stack
              component="ul"
              spacing="3px"
              sx={{
                '--pull': { xs: '16px', sm: '40px' },
                listStyle: 'none',
                m: 0,
                p: 0,
                // Room for the movies pulled out of the stack.
                pr: 'var(--pull)',
              }}
            >
              {visibleMovies.map((movie) => (
                <MovieSpine key={movie.id} movie={movie} />
              ))}
            </Stack>
          ) : (
            <Typography sx={{ py: 3, color: 'text.secondary' }}>
              {EMPTY_MESSAGES[filter]}
            </Typography>
          )}
        </Box>
      </Stack>
    </Container>
  )
}
