import {
  createContext,
  useState,
  useEffect,
  useCallback,
} from "react";

// Create Context
export const FavoritesContext = createContext();

// Safely read favorites from LocalStorage
const getSavedFavorites = () => {
  try {
    const savedFavorites = localStorage.getItem("github_favorites");

    if (!savedFavorites) return [];

    const parsedFavorites = JSON.parse(savedFavorites);

    return Array.isArray(parsedFavorites)
      ? parsedFavorites.filter((item) => item && item.id)
      : [];

  } catch (error) {
    console.error("Error reading favorites:", error);
    return [];
  }
};

// Context Provider
export const FavoritesProvider = ({ children }) => {

  // Favorites state
  const [favorites, setFavorites] = useState(getSavedFavorites);

  // Save favorites whenever the list changes
  useEffect(() => {
    try {
      localStorage.setItem(
        "github_favorites",
        JSON.stringify(favorites)
      );
    } catch (error) {
      console.error("Error saving favorites:", error);
    }
  }, [favorites]);

  // Add developer to favorites
  const addFavorite = useCallback((developer) => {
    if (!developer?.id) return;

    setFavorites((prevFavorites) => {

      const alreadyExists = prevFavorites.some(
        (item) => item.id === developer.id
      );

      if (alreadyExists) {
        return prevFavorites;
      }

      return [...prevFavorites, developer];

    });
  }, []);

  // Remove developer from favorites
  const removeFavorite = useCallback((developerId) => {
    setFavorites((prevFavorites) =>
      prevFavorites.filter(
        (item) => item.id !== developerId
      )
    );
  }, []);

  // Check whether developer is already favorited
  const isFavorite = useCallback((developerId) => {
    return favorites.some(
      (item) => item.id === developerId
    );
  }, [favorites]);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};