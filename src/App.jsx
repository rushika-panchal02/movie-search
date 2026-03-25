import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [moviesearch, setMoviesearch] = useState('');
  const [movie, setmovie] = useState([]);
  const [loading, setLoading] = useState(false);

  // Handle typing in input
  function handleMoviesearch(e) {
    setMoviesearch(e.target.value);
  }

  useEffect(() => {
  const timer = setTimeout(() => {
    if (moviesearch) searchMovie();
  }, 500);

  return () => clearTimeout(timer);
}, [moviesearch]);

async function searchMovie() {
  if (!moviesearch) return;

  setLoading(true);
  try {
    const res = await fetch(
      `https://api.tvmaze.com/search/shows?q=${moviesearch}`
    );
    const data = await res.json();
    setmovie(data);
  } catch (err) {
    console.error('Error fetching movies:', err);
  }
  setLoading(false);
}

function stripHtml(html) {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent || div.innerText || "";
}


  return (
    <div className="App">
      <h1>Movie Search App 🎬</h1>

      <input
        type="text"
        placeholder="Enter Movie Name"
        value={moviesearch}
        onChange={handleMoviesearch}
        onKeyDown={(e) => e.key === 'Enter' && searchMovie()}
      />

      <button onClick={searchMovie}>Search</button>

      <div className="movie-grid">
        {loading && <p>Loading...</p>}
        {!loading && movie.length === 0 && (
  <p>No results found 😢</p>
)}
        {movie.map((item) => (
<div className="movie-card" key={item.show.id}>
  <img src={item.show.image?.medium || 'https://via.placeholder.com/210x295?text=No+Image'} alt={item.show.name} />
  <h3>{item.show.name}</h3>
  <p><strong>Language:</strong> {item.show.language || 'Unknown'}</p>
  <p><strong>Genres:</strong> {item.show.genres?.join(', ') || 'N/A'}</p>
  <p><strong>Rating:</strong> {item.show.rating?.average || 'N/A'}</p>
  <p className="summary">
  {stripHtml(item.show.summary || "No summary")}
</p>
  <a href={item.show.url} target="_blank" rel="noreferrer">
  <button>View Details</button>
</a>
</div>
        ))}
      </div>
    </div>
  );
}

export default App;