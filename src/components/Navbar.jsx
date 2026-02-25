import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useMovies } from '../contexts/MovieContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  // ✅ Added 'movies' to context destructuring
  const { cart, setSearch, search, movies } = useMovies() 
  
  const [q, setQ] = useState(search || '')
  // ✅ Added suggestions state
  const [suggestions, setSuggestions] = useState([]) 
  
  const navigate = useNavigate()

  function submit(e) {
    e.preventDefault()
    setSearch(q)
    navigate('/')
    // ✅ Clear suggestions on submit
    setSuggestions([]) 
  }

  useEffect(() => {
    setQ(search || '')
  }, [search])

  // ✅ New Effect: Filter movies for suggestions
  useEffect(() => {
    if (!q.trim()) {
      setSuggestions([])
      return
    }

    const filtered = movies
      .filter((movie) =>
        movie.title.toLowerCase().includes(q.toLowerCase())
      )
      .slice(0, 5) // limit to top 5

    setSuggestions(filtered)
  }, [q, movies])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="nav">
      <div className="brand"> <Link to="/">CineMix</Link> </div>
      
      {/* ✅ Wrapped form in relative div for dropdown positioning */}
      <div className="search-container" style={{ position: 'relative' }}>
        <form className="search" onSubmit={submit}>
          <input
            placeholder="Search movies..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {/* ✅ Suggestions Dropdown UI */}
        {suggestions.length > 0 && (
          <ul className="suggestions" style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: '#1e293b',
            border: '1px solid #334155',
            listStyle: 'none',
            padding: 0,
            margin: 0,
            zIndex: 1000
          }}>
            {suggestions.map((movie) => (
              <li
                key={movie.id}
                onClick={() => {
                  setQ(movie.title)
                  setSearch(movie.title)
                  navigate('/')
                  setSuggestions([])
                }}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  padding: '10px', 
                  cursor: 'pointer',
                  borderBottom: '1px solid #334155',
                  color: 'white'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#334155'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <img
                  src={movie.poster}
                  alt={movie.title}
                  style={{
                    width: '40px',
                    height: '60px',
                    objectFit: 'cover',
                    borderRadius: '4px'
                  }}
                />
                <span>{movie.title}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="nav-actions">
        <Link to="/cart" className="cart-link">Cart ({cart.length})</Link>
        
        {user ? (
          <>
            {/* ✅ ONLY render this button if the user is an ADMIN */}
            {user.role === 'admin' && (
              <button
                onClick={() => navigate('/admin')}
                className="secondary"
              >
                Dashboard
              </button>
            )}

            <button className="btn-ghost" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </header>
  )
}