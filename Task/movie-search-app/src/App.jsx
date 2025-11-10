import { useState } from "react";
import "./App.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const API_KEY = "72bc447a"; // 🔑 OMDb API key

  const fetchMovies = async () => {
    if (!query.trim()) return;
    try {
      setError("");
      const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`;
      console.log("Fetching:", url);
      const res = await fetch(url);
      const data = await res.json();
      console.log("API Response:", data);

      if (data.Response === "False") {
        setMovies([]);
        setError(`Movies not found: ${data.Error}`);
      } else {
        setMovies(data.Search || []);
      }
    } catch (err) {
      console.error("Error fetching movies:", err);
      setError("Failed to fetch movie data.");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") fetchMovies();
  };

  return (
    <div className="container">
      <h1 className="title">🎬 Movie Search App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter movie title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button onClick={fetchMovies}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {movies.length > 0 && (
        <div className="movies-grid">
          {movies.map((movie) => (
            <div key={movie.imdbID} className="movie-card">
              <img
                src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200"}
                alt={movie.Title}
              />
              <div className="movie-details">
                <h3>{movie.Title}</h3>
                <p><strong>Year:</strong> {movie.Year}</p>
                <p><strong>Type:</strong> {movie.Type}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
