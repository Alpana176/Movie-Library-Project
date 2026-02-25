// AdminMovieCard.jsx
import React from 'react'
import "../styles/formStyles.css"

export default function AdminMovieCard({ movie, onEdit, onDelete }) {
  return (
    <div 
      className="custom-card p-2 h-100 d-flex flex-column align-items-center text-center" 
      style={{ backgroundColor: "#222", color: "#fff", borderRadius: "6px", maxWidth: "300px" }}
    >
      {/* Poster */}
      {movie.poster || movie.url ? (
        <div className="poster-wrapper mb-2">
          <img
            src={movie.poster || movie.url}
            alt={movie.title}
            className="poster-img rounded"
          />
        </div>
      ) : (
        <div className="bg-secondary text-light p-3 mb-2 rounded poster-wrapper">
          No Poster
        </div>
      )}

      {/* Movie Essentials */}
      <h6 className="mb-1">{movie.title}</h6>
      <p className="mb-1"><strong>Year:</strong> {movie.year}</p>
      <p className="mb-1"><strong>Genre:</strong> {movie.genre}</p>
      <p className="mb-2"><strong>Rating:</strong> {movie.rating}</p>

      {/* Actions */}
      <div className="d-flex justify-content-between w-100 mt-auto">
        <button
          className="btn btn-sm btn-warning flex-fill me-1"
          onClick={() => onEdit(movie)}
        >
          Edit
        </button>
        <button
          className="btn btn-sm btn-danger flex-fill ms-1"
          onClick={() => onDelete(movie.id)}
        >
          Remove
        </button>
      </div>
    </div>
  )
}
