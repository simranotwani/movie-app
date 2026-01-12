import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";
import MovieDetails from "./MovieDetails";

const API_KEY = "b42ec5c8";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const fetchMovies = async () => {
    if (!search.trim()) return;

    setLoading(true);
    setError("");
    setMovies([]);

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(
          search
        )}&apikey=${API_KEY}`
      );
      const data = await res.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError(data.Error);
      }
    } catch {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <Routes>
      {/* 🔹 PAGE 1: MOVIE SEARCH */}
      <Route
        path="/"
        element={
          <div className="app">
            <h1 className="center-title">Movie Search App 🎬</h1>

            <div className="search-box">
              <input
                type="text"
                placeholder="Enter movie name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchMovies()}
              />
              <button onClick={fetchMovies}>Search</button>
            </div>

            {loading && <p>Loading...</p>}
            {error && <p className="error">{error}</p>}

            <div className="movie-grid">
              {movies.map((movie) => (
                <div
                  className="movie-card clickable"
                  key={movie.imdbID}
                  onClick={() => navigate(`/movie/${movie.imdbID}`)}
                >
                  <img
                    src={
                      movie.Poster !== "N/A"
                        ? movie.Poster
                        : "https://via.placeholder.com/300"
                    }
                    alt={movie.Title}
                  />
                  <h3>{movie.Title}</h3>
                  <p>{movie.Year}</p>
                </div>
              ))}
            </div>
          </div>
        }
      />

      {/* 🔹 PAGE 2: MOVIE DETAILS */}
      <Route path="/movie/:imdbID" element={<MovieDetails />} />
    </Routes>
  );
}

export default App;

