import { useMovies } from '../contexts/MovieContext'

export default function MovieCard({ movie, onOpen }) {
  const { cart, toggleCart } = useMovies()

  // ✅ safer check: normalize IDs to numbers
  const selected = Array.isArray(cart) && cart.some(id => Number(id) === Number(movie.id))

  // ✅ always pick image from JSON `poster` or fallback to `url`
  const imageSrc = movie.poster || movie.url || ''

  return (
    <div className="movie-card">
      {/* Poster: Clicking here opens the modal */}
      <div className="poster" onClick={() => onOpen(movie)}>
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={movie.title}
            style={{
              width: "100%",
              height: "320px",
              objectFit: "cover",
              borderRadius: "6px"
            }}
          />
        ) : (
          <div className="poster-placeholder">Poster</div>
        )}
      </div>

      {/* Info */}
      <div className="info">
        {/* Title: Clicking here also opens the modal */}
        <h4 onClick={() => onOpen(movie)} style={{ cursor: 'pointer' }}>
            {movie.title}
        </h4>
        <div className="meta">★ {movie.rating} • {movie.year}</div>

        {/* Actions */}
        <div className="card-actions">
          <button
            onClick={(e) => {
                e.stopPropagation(); // Prevent opening modal when clicking 'Add'
                toggleCart(movie.id);
            }}
            className={`custom-btn ${selected ? 'primary' : ''}`}
          >
            {selected ? 'Remove' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  )
}