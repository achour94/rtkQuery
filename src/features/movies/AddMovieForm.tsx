import { useState, type FormEvent } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import { useAppDispatch, useAppSelector } from '../../app/hooks.ts'
import { addMovie, selectMovies } from './movieSlice.ts'

interface AddMovieFormProps {
  onAdded: () => void
}

export function AddMovieForm({ onAdded }: AddMovieFormProps) {
  const dispatch = useAppDispatch()
  const movies = useAppSelector(selectMovies)
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedName = name.trim()
    if (!trimmedName) {
      setError('Enter a movie name.')
      return
    }

    const existing = movies.find(
      (movie) => movie.name.toLowerCase() === trimmedName.toLowerCase(),
    )
    if (existing) {
      setError(`${existing.name} is already in your list.`)
      return
    }

    dispatch(addMovie(trimmedName))
    setName('')
    onAdded()
  }

  return (
    <Box
      component="form"
      noValidate
      onSubmit={handleSubmit}
      sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}
    >
      <TextField
        label="Movie name"
        value={name}
        onChange={(event) => {
          setName(event.target.value)
          setError('')
        }}
        error={Boolean(error)}
        helperText={error}
        autoComplete="off"
        fullWidth
      />
      <Button
        type="submit"
        variant="contained"
        disableElevation
        sx={{ height: 56, flexShrink: 0, px: 3 }}
      >
        Add movie
      </Button>
    </Box>
  )
}
