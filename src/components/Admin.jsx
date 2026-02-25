import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useMovies } from '../contexts/MovieContext'
import Navbar from './Navbar'
import { Navigate } from 'react-router-dom'
import "../styles/formStyles.css"
import AdminMovieCard from './AdminMovieCard'

// ✅ 1. Define the genres list based on your image
const PREDEFINED_GENRES = [
  "Action",
  "Adventure",
  "Animation",
  "Crime",
  "Drama",
  "Fantasy",
  "Historical Drama",
  "Romance",
  "Science Fiction",
  "Sci-Fi",
  "Thriller",
  "War"
];

export default function Admin() {
  const { user } = useAuth()
  const { movies, addMovie, updateMovie, deleteMovie } = useMovies()

  const [editing, setEditing] = useState(null)
  // ✅ 2. State to track if "Other" is selected
  const [isCustomGenre, setIsCustomGenre] = useState(false)
  
  const [form, setForm] = useState({
    title: '',
    year: '',
    genre: '',
    rating: '',
    description: '',
    poster: ''
  })

  // Only admin can access
  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" replace />
  }

  // Reset form for new movie
  function startAdd() {
    setEditing(null)
    setIsCustomGenre(false) // Reset custom genre toggle
    setForm({ title: '', year: '', genre: '', rating: '', description: '', poster: '' })
  }

  // Load movie into form for editing
  function startEdit(m) {
    setEditing(m.id)
    
    // ✅ Check if the movie's genre is one of our predefined ones
    // If it is NOT in the list, we enable "Custom Mode" so the text input shows
    const isPredefined = PREDEFINED_GENRES.includes(m.genre);
    setIsCustomGenre(!isPredefined);

    setForm({
      title: m.title,
      year: String(m.year ?? ''),
      genre: m.genre,
      rating: String(m.rating ?? ''),
      description: m.description,
      poster: m.poster || ''
    })
  }

  // Handle form submit
  function submit(e) {
    e.preventDefault()
    const payload = {
      title: form.title,
      year: Number(form.year),
      genre: form.genre,
      rating: Number(form.rating),
      description: form.description,
      poster: form.poster
    }
    if (editing) updateMovie(editing, payload)
    else addMovie(payload)
    startAdd()
  }

  // Handle poster upload (Base64)
  function onFile(e) {
    const file = e.target.files && e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setForm(f => ({ ...f, poster: reader.result }))
    }
    reader.readAsDataURL(file)
  }

  // ✅ Handle Dropdown Change
  function handleGenreSelect(e) {
    const value = e.target.value;
    if (value === "Other") {
      setIsCustomGenre(true);
      setForm({ ...form, genre: "" }); // Clear genre so they can type a new one
    } else {
      setIsCustomGenre(false);
      setForm({ ...form, genre: value });
    }
  }

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <div className="row">

          {/* Admin Form Panel */}
          <div className="col-md-4">
            <div className="custom-card p-4">
              <h3 className="text-light mb-3">{editing ? "Edit Movie" : "Add Movie"}</h3>
              <form onSubmit={submit}>
                <input
                  className="form-control custom-input mb-2"
                  placeholder="Title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
                <input
                  className="form-control custom-input mb-2"
                  placeholder="Year"
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                  required
                />

                {/* ✅ GENRE DROPDOWN */}
                <select 
                  className="form-control custom-input mb-2"
                  value={isCustomGenre ? "Other" : form.genre}
                  onChange={handleGenreSelect}
                  required={!isCustomGenre} // Required only if not typing custom
                >
                  <option value="" disabled>Select Genre</option>
                  {PREDEFINED_GENRES.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                  <option value="Other">Other (Custom)</option>
                </select>

                {/* ✅ CUSTOM GENRE INPUT (Visible only if "Other" is selected) */}
                {isCustomGenre && (
                  <input
                    className="form-control custom-input mb-2"
                    placeholder="Type Custom Genre"
                    value={form.genre}
                    onChange={(e) => setForm({ ...form, genre: e.target.value })}
                    required
                    autoFocus
                  />
                )}

                <input
                  className="form-control custom-input mb-2"
                  placeholder="Rating"
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: e.target.value })}
                  required
                />
                <input
                  className="form-control custom-input mb-2"
                  placeholder="Poster URL (optional)"
                  value={form.poster}
                  onChange={(e) => setForm({ ...form, poster: e.target.value })}
                />
                <label className="text-light mt-2">Or upload image</label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control custom-input mb-2"
                  onChange={onFile}
                />
                {form.poster && (
                  <div className="mb-2">
                    <img
                      src={form.poster}
                      alt="Poster Preview"
                      className="img-fluid rounded"
                      style={{ maxHeight: "200px", objectFit: "cover" }}
                    />
                  </div>
                )}
                <textarea
                  className="form-control custom-input mb-3"
                  placeholder="Description"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                />
                <button type="submit" className="btn custom-btn w-100">
                  {editing ? "Update Movie" : "Add Movie"}
                </button>
                {editing && (
                  <button
                    type="button"
                    className="btn btn-secondary w-100 mt-2"
                    onClick={startAdd}
                  >
                    Cancel
                  </button>
                )}
              </form>
            </div>
          </div>

          {/* Movie List */}
          <div className="col-md-8">
            <h2 className="text-light mb-3">Movies</h2>
            <div className="row">
              {movies.map((m) => (
                <div key={m.id} className="col-md-6 mb-4">
                  <AdminMovieCard
                    movie={m}
                    onEdit={startEdit}
                    onDelete={deleteMovie}
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}