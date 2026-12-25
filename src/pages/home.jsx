import { useState, useEffect } from "react";
import { getPopular } from "../api/movies";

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
    <ul>
      {popular.map((m) => (
        <li key={m.id}>{m.title}</li>
      ))}
    </ul>
  );
}

export default Home;
