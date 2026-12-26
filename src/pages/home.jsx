import { useState, useEffect } from "react";
import { getPopular } from "../api/movies";
import MovieCard from "../components/MovieCard";

function Home() {
const [popular, setPopular] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
    setLoading(true);
    setError(null);
    getPopular()
    .then((data) => setPopular(data))
    .catch((err) => setError(err.message))
    .finally(() => setLoading(false));
}, []);

if (loading) return <p>Loading Movies ...</p>;
if (error) return <p role="alert">Something went wrong: {error}</p>;
if (popular.length === 0) return <p>No movies found</p>;

return (
    <div className="grid grid-cols-2 gap-4 p-4 md:grid-cols-4">
    {popular.map((m) => (
        <MovieCard key={m.id} movie={m}/>
    ))}
</div>
);
}

export default Home;


