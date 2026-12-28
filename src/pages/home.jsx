import { useState, useEffect } from "react";
import { getPopular, searchMovies } from "../api/movies";
import MovieCard from "../components/MovieCard";
import { useSearchParams } from "react-router";

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const [popular, setPopular] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const request = query.trim() ? searchMovies(query.trim()) : getPopular();

    request
      .then((data) => setPopular(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [query]);

  function handleChange(event) {
    setSearchParams({ q: event.target.value });
  }

  useEffect(() => {
  document.title = "Home"
}, [])

  return (
    <div className="p-4">
        <h1 className="sr-only">Popular movies</h1>
      <label htmlFor="search" className="sr-only">
        Search movies
      </label>
      <input
        id="search"
        type="search"
        value={query}
        onChange={handleChange}
        placeholder="Search movies..."
        className="mb-4 w-full rounded-lg border border-gray-300 p-2"
      />

      {loading && <p>Loading movies ...</p>}
      {error && <p role="alert">Something went wrong: {error}</p>}
      {!loading && !error && popular.length === 0 && <p>No movies found</p>}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {popular.map((m, index) => (
          <MovieCard key={m.id} movie={m} index={index}/>
        ))}
      </div>
    </div>
  );
}

export default Home;
