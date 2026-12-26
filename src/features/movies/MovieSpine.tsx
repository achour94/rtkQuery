import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket'
import ShoppingBasketOutlinedIcon from '@mui/icons-material/ShoppingBasketOutlined'
import { useAppDispatch } from '../../app/hooks.ts'
import { addToBasket, addToLikedMovies, type Movie } from './movieSlice.ts'

const SPINE_COLORS = [
  { background: '#2B4C9B', text: '#FFFFFF' },
  { background: '#E0A526', text: '#1B2440' },
  { background: '#7A2E5D', text: '#FFFFFF' },
  { background: '#12756B', text: '#FFFFFF' },
  { background: '#BF3B2B', text: '#FFFFFF' },
]

/** Derived from the name, so a movie keeps its color in every view. */
function getSpineColor(name: string) {
  let hash = 0
  for (const char of name) {
    hash = (hash * 33 + char.codePointAt(0)!) >>> 0
  }
  return SPINE_COLORS[hash % SPINE_COLORS.length]
}

interface MovieSpineProps {
  movie: Movie
}

export function MovieSpine({ movie }: MovieSpineProps) {
  const dispatch = useAppDispatch()
  const { id, name, inBasket, isLiked } = movie
  const color = getSpineColor(name)

  const likeLabel = isLiked ? `Unlike ${name}` : `Like ${name}`
  const basketLabel = inBasket
    ? `Remove ${name} from basket`
    : `Add ${name} to basket`

  return (
    <Box
      component="li"
      sx={{
        display: 'flex',
        alignItems: 'center',
        minHeight: 64,
        pl: { xs: 2, sm: 3 },
        pr: 1,
        borderRadius: '3px',
        bgcolor: color.background,
        color: color.text,
        // A movie in the basket is pulled out of the stack.
        transform: inBasket ? 'translateX(var(--pull))' : 'none',
        transition: 'transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
      }}
    >
      <Typography
        component="span"
        sx={{
          flex: 1,
          minWidth: 0,
          py: 1,
          fontFamily: '"Archivo Narrow", sans-serif',
          fontSize: { xs: '1.25rem', sm: '1.5rem' },
          fontWeight: 700,
          lineHeight: 1.2,
          overflowWrap: 'anywhere',
        }}
      >
        {name}
      </Typography>
      <Tooltip title={isLiked ? 'Unlike' : 'Like'}>
        <IconButton
          color="inherit"
          aria-label={likeLabel}
          onClick={() => dispatch(addToLikedMovies(id))}
          sx={focusRing}
        >
          {isLiked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
      </Tooltip>
      <Tooltip title={inBasket ? 'Remove from basket' : 'Add to basket'}>
        <IconButton
          color="inherit"
          aria-label={basketLabel}
          onClick={() => dispatch(addToBasket(id))}
          sx={focusRing}
        >
          {inBasket ? <ShoppingBasketIcon /> : <ShoppingBasketOutlinedIcon />}
        </IconButton>
      </Tooltip>
    </Box>
  )
}

const focusRing = {
  p: 1.25,
  '&.Mui-focusVisible': {
    outline: '2px solid currentColor',
    outlineOffset: '-4px',
  },
}
