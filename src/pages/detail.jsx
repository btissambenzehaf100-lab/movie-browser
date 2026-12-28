import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getMovie } from "../api/movies";

const COVER_BASE = "https://image.tmdb.org/t/p/w500";

function Detail() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getMovie(id)
      .then((data) => setMovie(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    document.title = movie ? movie.title : "Loading movie";
  }, [movie]);

  if (loading) return <p className="p-4">Loading movie ...</p>;
  if (error)
    return (
      <p role="alert" className="p-4">
        Something went wrong: {error}
      </p>
    );
  if (!movie) return <p className="p-4">Movie not found</p>;

  return (
    <div className="mx-auto max-w-3xl p-4">
      <Link to="/" className="text-blue-600 hover:underline">
        Back to the list
      </Link>

      <div className="mt-4 flex flex-col gap-6 md:flex-row">
        {movie.poster_path ? (
          <img
            src={COVER_BASE + movie.poster_path}
            alt={"poster of " + movie.title}
            width="500"
            height="750"
            className="w-full rounded-lg md:w-64 h-auto"
          />
        ) : (
          <div className="flex h-96 w-full items-center justify-center rounded-lg bg-gray-200 text-gray-500 md:w-64">
            No image
          </div>
        )}

        <div>
          <h1 className="text-3xl font-semibold text-gray-800">
            {movie.title}
          </h1>
          <p className="mt-1 text-gray-500">
            {movie.release_date
              ? movie.release_date.slice(0, 4)
              : "Unknown year"}
            {" - "}
            Rating: {movie.vote_average.toFixed(1)}
          </p>

          <ul className="mt-3 flex flex-wrap gap-2">
            {movie.genres.map((m) => (
              <li
                key={m.id}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm"
              >
                {m.name}
              </li>
            ))}
          </ul>

          <p className="mt-4 text-gray-700">
            {movie.overview || "No description."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Detail;
