import { useMemo } from "react";
import { Link } from "react-router-dom"; // Added for navigation
import { useMovies } from "../contexts/MovieContext";

// Optional: import specific styles if needed, though Code 1 likely relies on global CSS
// import "../styles/formStyles.css"; 

export default function MovieModal({ movie, onClose }) {
  const { toggleCart, cart } = useMovies();
  const selected = cart.includes(movie.id);

  const watchNow = () => {
    alert(`Enjoy watching ${movie.title}!`);
  };

  // --- LOGIC FROM CODE 1 (Detailed Ratings) ---
  // Safe numbers for rating & votes
  const rating10 = Number(movie.rating || 0);            // 0-10
  const votes = useMemo(() => Number(movie.votes || 0), [movie.votes]);

  // imdb url fallback
  const imdbUrl = movie.imdbId
    ? `https://www.imdb.com/title/${movie.imdbId}/`
    : `https://www.imdb.com/find/?q=${encodeURIComponent(
        `${movie.title} ${movie.year || ""}`.trim()
      )}&s=tt`;

  // --- DATA FALLBACKS (To support both data structures) ---
  const displayImage = movie.poster || movie.url || "";
  const displayDirector = movie.director || movie.director_name || "-";
  const displayCast = Array.isArray(movie.cast) ? movie.cast.join(", ") : (movie.cast || "-");
  
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        {/* BODY: scrollable area */}
        <div className="modal-body">
          <div className="modal-left">
            <div
              className="poster-large"
              style={
                displayImage ? { backgroundImage: `url(${displayImage})` } : {}
              }
              aria-label={displayImage ? `${movie.title} poster` : "Poster placeholder"}
            >
              {!displayImage && "Poster"}
            </div>
          </div>

          <div className="modal-right">
            <h2>
              {movie.title} <span className="muted">({movie.year})</span>
            </h2>

            <div className="meta">
              {movie.genre} • ★ {rating10.toFixed(1)}
              {movie.duration ? ` • ${movie.duration}` : ""} 
              {votes ? <span className="votes"> • {votes.toLocaleString()} votes</span> : null}
            </div>

            <h3>Overview</h3>
            {/* Fallback to summary if description is missing (from Code 2 logic) */}
            <p className="desc">{movie.description || movie.summary}</p>

            <div className="row">
              <button className="primary" onClick={watchNow}>
                Watch Now
              </button>
          
              <button
                onClick={() => toggleCart(movie.id)}
                className={selected ? "primary" : ""}
                aria-pressed={selected}
              >
                {selected ? "Selected" : "Add to Cart"}
              </button>

              {/* --- ADDED FEATURE FROM CODE 2: VIEW DETAILS LINK --- */}
              {/* We add onClick={onClose} so the modal closes when navigating */}
            </div>
          </div>
        </div>

        {/* FOOTER: fixed, no scroll (Kept from Code 1) */}
        <div className="modal-footer">
          {/* LEFT: Details */}
          <div className="modal-footer-left">
            <h3>Details</h3>

            <div className="detail-row">
              <span className="label">Director</span>
              <span className="value">{displayDirector}</span>
            </div>

            <div className="detail-row">
              <span className="label">Cast</span>
              <span className="value">{displayCast}</span>
            </div>

            <div className="detail-row">
              <span className="label">Languages</span>
              <span className="value">{movie.language || "-"}</span>
            </div>

            <div className="detail-row">
              <span className="label">Production</span>
              <span className="value">{movie.productionCompanies || movie.country || "-"}</span>
            </div>

            <div className="detail-row">
              <span className="label">Release Date</span>
              <span className="value">{movie.releaseDate || movie.year || "-"}</span>
            </div>
          </div>

          {/* RIGHT: Ratings panel (Kept Code 1's SVG visual) */}
          <div
            className="modal-footer-right"
            itemScope
            itemType="https://schema.org/AggregateRating"
          >
            <h3 className="section-title">Rating</h3>

            {/* circular badge + votes */}
            <div className="rating-top">
              <div className="circle-wrap" aria-label={`Rating ${rating10.toFixed(1)} out of 10`}>
                <svg className="circle" viewBox="0 0 100 100" role="img" aria-hidden="true">
                  <circle className="track" cx="50" cy="50" r="44" />
                  <circle
                    className="prog"
                    cx="50"
                    cy="50"
                    r="44"
                    style={{
                      strokeDasharray: 276.46, // 2πr with r=44
                      strokeDashoffset: 276.46 * (1 - Math.min(1, Math.max(0, rating10 / 10))),
                    }}
                  />
                </svg>
                <div className="circle-center">
                  <div className="circle-number" itemProp="ratingValue">
                    {rating10.toFixed(1)}
                  </div>
                </div>
              </div>

              <div className="votes-text">
                {votes ? `From ${votes.toLocaleString()} votes` : "—"}
              </div>
            </div>

            {/* horizontal progress */}
            <div className="rating-progress" aria-label="Rating progress from 0 to 10">
              <div className="rating-progress-track">
                <div
                  className="rating-progress-fill"
                  style={{ width: `${Math.min(100, Math.max(0, (rating10 / 10) * 100))}%` }}
                />
              </div>
              <div className="rating-scale">
                <span>0</span>
                <span>5</span>
                <span>10</span>
              </div>
            </div>

            {/* IMDb button */}
            <a
              className="imdb-btn"
              href={imdbUrl}
              target="_blank"
              rel="noopener noreferrer"
              itemProp="url"
            >
              <span className="imdb-icon">IMDb</span>
              <span>View on IMDb</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}