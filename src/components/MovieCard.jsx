import { Link } from "react-router"

const POSTER_BASE = "https://image.tmdb.org/t/p/w500"

function MovieCard({ movie }) {
const year = movie.release_date ? movie.release_date.slice(0, 4) : "Unknown year"

return (
    <Link to={"/movie/" + movie.id}>
    <article className="overflow-hidden rounded-lg bg-white shadow-md transition hover:shadow-xl">
        {movie.poster_path ? (
        <img
            src={POSTER_BASE + movie.poster_path}
            alt={"poster of " + movie.title}
            className="aspect-[2/3] w-full object-cover"
        />
        ) : (
        <div className="flex aspect-[2/3] w-full items-center justify-center bg-gray-200 text-gray-500">
            No image
        </div>
        )}
        <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800">{movie.title}</h2>
        <p className="text-sm text-gray-500">
            {year} - Rating: {movie.vote_average.toFixed(1)}
        </p>
        </div>
    </article>
    </Link>
)
}

export default MovieCard