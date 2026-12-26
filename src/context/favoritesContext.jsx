import { createContext, useContext, useState } from "react"

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [Favorites, setFavorites] = useState([])

  function toggleFavorite(movie) {
    const exists = Favorites.some((m) => m.id === movie.id)
    if (exists) {
      setFavorites(Favorites.filter((m) => m.id !== movie.id))
    } else {
      setFavorites([...Favorites, movie])
    }
  }

  function isFavorite(id) {
    return Favorites.some((m) => m.id === id)
  }

  const value = { Favorites, toggleFavorite, isFavorite }

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error("useFavorites must be used inside FavoritesProvider")
  }
  return context
}