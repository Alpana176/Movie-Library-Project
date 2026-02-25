import { useMovies } from '../contexts/MovieContext'

export default function Filters({ movies, value, onChange }) {
  const { genres } = useMovies()
  const years = Array.from(new Set(movies.map((m) => m.year).filter(Boolean))).sort((a,b)=>b-a)

  return (
    <div className="filters">
      <div className="filter-row">
        <label>Genre</label>
        <div className="chips">
          <button className={!value.genre? 'active':''} onClick={() => onChange({ ...value, genre: '' })}>All</button>
          {genres.map((g) => (
            <button key={g} className={value.genre===g? 'active':''} onClick={() => onChange({ ...value, genre: g })}>{g}</button>
          ))}
        </div>
      </div>
      <div className="filter-row">
        <label>Year</label>
        <select value={value.year} onChange={(e)=>onChange({...value, year:e.target.value})}>
          <option value="">All</option>
          {years.map(y=> <option key={y} value={y}>{y}</option>)}
        </select>
      </div>
      <div className="filter-row">
        <label>Min Rating</label>
        <input type="range" min="0" max="10" value={value.minRating || 0} onChange={(e)=>onChange({...value, minRating: e.target.value})} />
        <div className="muted">{value.minRating || 0}+</div>
      </div>
    </div>
  )
}
