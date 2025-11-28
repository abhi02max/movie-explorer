import { useEffect,useState } from "react";
import { useParams, Link } from "react-router-dom";

function MovieDetail() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);   
    const API_KEY = 'e046640b';
    
    useEffect(() => {
        const fetchMovieDetail = async () => {
            setLoading(true);   
            setError(null);
            try {
                const response = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`);
                const data = await response.json();
                if (data.Response === "True") {
                    setMovie(data); 
                } else {
                    setError(data.Error);
                }
            } catch (err) {
                setError("Failed to fetch movie details. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchMovieDetail();
    }, [id]);

    if (loading) {
        return <p className="loading">Loading...</p>;
    }
    if (error) {
        return <p className="error">{error}</p>;
    }
    return (
    <div className="detail-container">
      {/* Back Button */}
      <Link to="/" className="back-btn">⬅ Back to Search</Link>

      <div className="detail-content">
        {/* Left Column: Poster */}
        <div className="detail-poster">
          <img 
            src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"} 
            alt={movie.Title} 
          />
        </div>

        {/* Right Column: Info */}
        <div className="detail-info">
          <h1>{movie.Title} <span className="year">({movie.Year})</span></h1>
          
          <div className="tags">
            <span className="rating">⭐ {movie.imdbRating}</span>
            <span className="genre">{movie.Genre}</span>
            <span className="runtime">{movie.Runtime}</span>
          </div>

          <p className="plot">{movie.Plot}</p>

          <h3>Cast</h3>
          <p>{movie.Actors}</p>

          <h3>Awards</h3>
          <p>{movie.Awards}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;