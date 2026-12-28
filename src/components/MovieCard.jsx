import { Link } from "react-router";
import { useFavorites } from "../context/favoritesContext";

const POSTER_BASE = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie, index }) {
  const year = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "Unknown year";
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(movie.id);

  return (
    <article className="overflow-hidden rounded-lg bg-white shadow-md transition hover:shadow-xl">
      <Link to={"/movie/" + movie.id}>
        {movie.poster_path ? (
          <img
            src={POSTER_BASE + movie.poster_path}
            alt={"poster of " + movie.title}
            width="500"
            height="750"
            loading={index < 4 ? "eager" : "lazy"}
            className="aspect-[2/3] w-full object-cover"
          />
        ) : (
          <div className="flex aspect-[2/3] w-full items-center justify-center bg-gray-200 text-gray-500">
            No image
          </div>
        )}

        <h2 className="text-lg font-semibold px-4 pt-4 text-gray-800">{movie.title}</h2>
      </Link>
      <div className="p-4">
        <button
          className="mt-2 rounded bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
          type="button"
          onClick={() => toggleFavorite(movie)}
          aria-pressed={favorite}
          aria-label={
            favorite
              ? "Remove " + movie.title + " from favorites"
              : "Add " + movie.title + " to favorites"
          }
        >
          {favorite ? "Remove" : "Favorite"}
        </button>
        <p className="text-sm text-gray-500">
          {year} - Rating: {movie.vote_average.toFixed(1)}
        </p>
      </div>
    </article>
  );
}

export default MovieCard;
