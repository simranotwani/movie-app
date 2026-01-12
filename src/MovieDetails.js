import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./MovieDetails.css";

const API_KEY = "b42ec5c8";

function MovieDetails() {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await fetch(
        `https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`
      );
      const data = await res.json();
      setMovie(data);
      setLoading(false);
    };
    fetchMovie();
  }, [imdbID]);

  if (loading) return <div className="details-loading">Loading...</div>;

  return (
    <div className="details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Back
      </button>

      <div className="details-container">
        <div className="details-poster">
          <img src={movie.Poster} alt={movie.Title} />
        </div>

        <div className="details-info">
          <h1>{movie.Title}</h1>

          <p className="tagline">
            {movie.Year} • {movie.Runtime} • {movie.Rated}
          </p>

          <div className="info-block">
            <h3>🎭 Genre</h3>
            <p>{movie.Genre}</p>
          </div>

          <div className="info-block">
            <h3>🎬 Plot</h3>
            <p>{movie.Plot}</p>
          </div>

          <div className="info-block">
            <h3>👨‍🎤 Actors</h3>
            <p>{movie.Actors}</p>
          </div>

          <div className="info-block">
            <h3>🎥 Director</h3>
            <p>{movie.Director}</p>
          </div>

          <div className="info-block">
            <h3>⭐ Ratings</h3>
            <p>IMDb: {movie.imdbRating} / 10</p>
            <p>Votes: {movie.imdbVotes}</p>
          </div>

          <div className="info-block">
            <h3>🌍 Language</h3>
            <p>{movie.Language}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;


