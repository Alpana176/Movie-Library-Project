import { useEffect, useState } from 'react'
import { useMovies } from '../contexts/MovieContext'

export default function HeroSlider() {
  const { movies } = useMovies()
  const featured = movies.slice(0, 4)
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setI((s) => (s + 1) % featured.length), 4500)
    return () => clearInterval(t)
  }, [featured.length])

  if (!featured.length) return null

  const cur = featured[i]

  // ✅ Handle "Watch Now" click
  const handleWatch = () => {
    alert(`You are watching ${cur.title}`)
  }

  // ✅ Handle "Add to Watchlist" click
  const handleAddWatchlist = () => {
    alert("Added to watch list")
  }

  return (
    <div
      className="hero hero-slider"
      style={{
        backgroundImage: cur.poster
          ? `linear-gradient(90deg, rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url(${cur.poster})`
          : 'linear-gradient(90deg, rgba(0,0,0,0.6), rgba(0,0,0,0.4))'
      }}
    >
      <div className="hero-inner">
        <h1>{cur.title}</h1>
        <p className="lead">{cur.description}</p>
        <div className="hero-actions">
          {/* ✅ Added onClick handlers here */}
          <button className="primary" onClick={handleWatch}>
            Watch Now
          </button>
          <button className="secondary" onClick={handleAddWatchlist}>
            + Add to Watchlist
          </button>
        </div>
      </div>
      <div className="hero-dots">
        {featured.map((f, idx) => (
          <button
            key={f.id}
            className={idx === i ? 'dot active' : 'dot'}
            onClick={() => setI(idx)}
          />
        ))}
      </div>
    </div>
  )
}