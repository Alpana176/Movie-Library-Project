import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'

const MovieContext = createContext()

export function MovieProvider({ children }) {
  const { user } = useAuth()
  const cartKey = user ? `ml_cart_${user.username}` : 'ml_cart'

  // ✅ Cart initialization
  const [cart, setCart] = useState(() => {
    try {
      const data = JSON.parse(localStorage.getItem(cartKey))
      return Array.isArray(data) ? data.filter(x => x != null) : []
    } catch {
      return []
    }
  })

  const [movies, setMovies] = useState([])

  const [genres, setGenres] = useState([])
  const [search, setSearch] = useState('')

  // ✅ Load movies.json from public and normalize url → poster
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('ml_movies'))
    if (stored && Array.isArray(stored)) {
      setMovies(stored)
      setGenres([...new Set(stored.map(m => m.genre))])
      return
    }

    ;(async () => {
      try {
        const res = await fetch('/movies.json')
        const data = await res.json()
        const normalized = data.map(m => ({
          ...m,
          poster: m.poster || m.url || '' // ✅ normalize image field
        }))
        setMovies(normalized)
        setGenres([...new Set(normalized.map(m => m.genre))])
        localStorage.setItem('ml_movies', JSON.stringify(normalized))
        localStorage.setItem('ml_genres', JSON.stringify([...new Set(normalized.map(m => m.genre))]))
      } catch (err) {
        console.error('Failed to load movies.json', err)
      }
    })()
  }, [])

  // ✅ Keep cart in sync with user
  useEffect(() => {
    try {
      const key = user ? `ml_cart_${user.username}` : 'ml_cart'
      const data = JSON.parse(localStorage.getItem(key)) || []
      setCart(Array.isArray(data) ? data.filter(x => x != null) : [])
    } catch {
      setCart([])
    }
  }, [user])

  // ✅ Persist changes
  useEffect(() => {
    localStorage.setItem('ml_movies', JSON.stringify(movies))
  }, [movies])

  useEffect(() => {
    localStorage.setItem('ml_genres', JSON.stringify(genres))
  }, [genres])

  useEffect(() => {
    localStorage.setItem(cartKey, JSON.stringify(cart))
  }, [cart, cartKey])

  // ✅ Admin functions
  function addMovie(m) {
    const maxId = movies.reduce((max, mv) => (typeof mv.id === "number" && mv.id > max ? mv.id : max), 0)
    const newMovie = { 
      ...m, 
      id: maxId + 1,
      poster: m.poster || m.url || '', // normalize poster
      createdBy: user?.username || 'unknown' 
    }
    setMovies(prev => [newMovie, ...prev])

    if (m.genre && !genres.includes(m.genre)) {
      setGenres(g => [m.genre, ...g])
    }
  }

  function updateMovie(id, patch) {
    setMovies(prev => prev.map(mv => (
      mv.id === id ? { ...mv, ...patch, poster: patch.poster || patch.url || mv.poster } : mv
    )))
    if (patch.genre && !genres.includes(patch.genre)) setGenres(g => [patch.genre, ...g])
  }

  function deleteMovie(id) {
    setMovies(prev => prev.filter(mv => mv.id !== id))
    setCart(c => c.filter(cid => cid !== id))
  }

  function toggleCart(id) {
    if (id == null) return
    const safeId = typeof id === 'string' ? parseInt(id, 10) : id
    if (Number.isNaN(safeId)) return
    setCart(c =>
      c.includes(safeId)
        ? c.filter(x => x !== safeId)
        : [...c, safeId]
    )
  }

  function addGenre(g) {
    if (!g) return
    if (!genres.includes(g)) setGenres(prev => [g, ...prev])
  }

  return (
    <MovieContext.Provider
      value={{
        movies,
        addMovie,
        updateMovie,
        deleteMovie,
        cart,
        toggleCart,
        genres,
        addGenre,
        search,
        setSearch
      }}
    >
      {children}
    </MovieContext.Provider>
  )
}

export function useMovies() {
  return useContext(MovieContext)
}

export default MovieContext
