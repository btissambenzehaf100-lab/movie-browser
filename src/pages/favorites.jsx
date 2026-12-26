import { Link } from "react-router";
import { useFavorites } from "../context/favoritesContext";
import MovieCard from "../components/MovieCard";
import { useEffect } from "react";

function Favorites() {
  const { favorites } = useFavorites();

  useEffect(() => {
    document.title = "Favorites";
  }, []);

  if (favorites.length === 0) {
    return (
      <div className="p-4">
        <h1 className="mb-2 text-2xl font-semibold">Favorites</h1>
        <p>You have no favorites yet.</p>
        <Link to="/" className="text-blue-600 hover:underline">
          Find movies to add
        </Link>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="mb-1 text-2xl font-semibold">Favorites</h1>
      <p className="mb-4 text-gray-500">
        {favorites.length} {favorites.length === 1 ? "movie" : "movies"}
      </p>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {favorites.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </div>
  );
}

export default Favorites;
