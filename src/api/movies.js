const KEY = import.meta.env.VITE_TMDB_KEY
const BASE = "https://api.themoviedb.org/3"

export async function searchMovies(word) {
    const res = await fetch (BASE + "/search/movie" + "?api_key=" + KEY + "&query=" + encodeURIComponent(word))
    if (!res.ok) {
        throw new Error("Request failed: " + res.status)
    }
    const data = await res.json()
    return data.results ?? []
}

export async function getMovie(id){
    const res = await fetch(BASE + "/movie/"+ id + "?api_key=" + KEY)
    if (!res.ok) {
        throw new Error("Request failed: " + res.status)
    }
    const data = await res.json()
    return data
}

export async function getPopular() {
    const res = await fetch(BASE + "/movie/popular?" + "api_key=" + KEY)
    if (!res.ok) {
        throw new Error("Request failed: " + res.status)
    }
    const data = await res.json()
    return data.results ?? []
}