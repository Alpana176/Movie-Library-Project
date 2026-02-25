import { useEffect, useMemo, useState } from 'react'
import Navbar from './Navbar'
import { useMovies } from '../contexts/MovieContext'
import MovieCard from './MovieCard'
import MovieModal from './MovieModal'
import Filters from './Filters'
import HeroSlider from './HeroSlider'
// import UserDashboard from './UserDashboard'

export default function UserHome() {
  // Consolidate context calls
  const { movies, search } = useMovies()
  
  const [query, setQuery] = useState(search)
  const [filter, setFilter] = useState({ genre: '', year: '', minRating: 0 })
  
  // State for the Popup Modal
  const [selected, setSelected] = useState(null)

  useEffect(() => { document.title = 'CineMix - Movies' }, [])
  useEffect(() => { setQuery(search) }, [search])

  const filtered = useMemo(() => {
    return movies.filter((m) => {
      if (query && !m.title.toLowerCase().includes(query.toLowerCase())) return false
      if (filter.genre && m.genre !== filter.genre) return false
      if (filter.year && String(m.year) !== String(filter.year)) return false
      if (filter.minRating && Number(m.rating) < Number(filter.minRating)) return false
      return true
    })
  }, [movies, query, filter])

  return (
    <div>
      <Navbar onSearch={(q) => setQuery(q)} />
      <div className="page">
        <HeroSlider />
        {/* <UserDashboard /> */}

        <section className="browse">
          <div className="left-col">
            <h2>Browse by Genre</h2>
            <Filters movies={movies} value={filter} onChange={setFilter} />
          </div>
          
          <div className="right-col">
            <div className="grid">
              {filtered.map((m) => (
                <MovieCard 
                  key={m.id} 
                  movie={m} 
                  // Because we updated MovieCard to send the movie object, 
                  // we can just pass the state setter here:
                  onOpen={setSelected} 
                />
              ))}
            </div>
          </div>                  
        </section>
      
        {/* The Modal Popup */}
        {selected && (
          <MovieModal 
            movie={selected} 
            onClose={() => setSelected(null)} 
          />
        )}
      </div>
    </div>
  )
}