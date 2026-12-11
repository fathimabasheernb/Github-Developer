import {
  createContext,
  useState,
  useEffect,
  useCallback,
} from "react";

// Create Context
export const AppSettingsContext = createContext();

// Safely read LocalStorage
const getStoredData = (key, fallback) => {
  try {
    const storedData = localStorage.getItem(key);
    return storedData ? JSON.parse(storedData) : fallback;
  } catch (error) {
    console.error(`Error reading ${key}:`, error);
    return fallback;
  }
};

// Context Provider
export const AppSettingsProvider = ({ children }) => {
  // Theme preference
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem("github_theme");
      return savedTheme === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  // Display preference
  const [viewMode, setViewMode] = useState(() => {
    try {
      const savedMode = localStorage.getItem("github_viewMode");
      return savedMode === "list" ? "list" : "grid";
    } catch {
      return "grid";
    }
  });

  // Recently searched developers
  const [recentSearches, setRecentSearches] = useState(() =>
    getStoredData("github_recentSearches", [])
  );

  // Recently viewed developers
  const [recentViewed, setRecentViewed] = useState(() =>
    getStoredData("github_recentViewed", [])
  );

  // Apply theme globally
  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );
  }, [theme]);

  // Save theme
  useEffect(() => {
    try {
      localStorage.setItem("github_theme", theme);
    } catch (error) {
      console.error("Error saving theme:", error);
    }
  }, [theme]);

  // Save view mode
  useEffect(() => {
    try {
      localStorage.setItem("github_viewMode", viewMode);
    } catch (error) {
      console.error("Error saving view mode:", error);
    }
  }, [viewMode]);

  // Save recent searches
  useEffect(() => {
    try {
      localStorage.setItem(
        "github_recentSearches",
        JSON.stringify(recentSearches)
      );
    } catch (error) {
      console.error("Error saving recent searches:", error);
    }
  }, [recentSearches]);

  // Save recently viewed developers
  useEffect(() => {
    try {
      localStorage.setItem(
        "github_recentViewed",
        JSON.stringify(recentViewed)
      );
    } catch (error) {
      console.error("Error saving recently viewed developers:", error);
    }
  }, [recentViewed]);

  // Change theme
  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) =>
      prevTheme === "light" ? "dark" : "light"
    );
  }, []);

  // Change display mode
  const toggleViewMode = useCallback(() => {
    setViewMode((prevMode) =>
      prevMode === "grid" ? "list" : "grid"
    );
  }, []);

  // Add recent search
  const addRecentSearch = useCallback((username) => {
    if (!username?.trim()) return;

    const search = username.trim();

    setRecentSearches((prev) => [
      search,
      ...prev.filter(
        (item) =>
          item.toLowerCase() !== search.toLowerCase()
      ),
    ].slice(0, 5));
  }, []);

  // Add recently viewed developer
  const addRecentViewed = useCallback((developer) => {
    if (!developer?.id) return;

    setRecentViewed((prev) => [
      developer,
      ...prev.filter(
        (item) => item.id !== developer.id
      ),
    ].slice(0, 5));
  }, []);

  // Reset preferences
  const resetSettings = useCallback(() => {
    setTheme("light");
    setViewMode("grid");
    setRecentSearches([]);
    setRecentViewed([]);
  }, []);

  return (
    <AppSettingsContext.Provider
      value={{
        theme,
        viewMode,
        recentSearches,
        recentViewed,

        setTheme,
        setViewMode,

        toggleTheme,
        toggleViewMode,

        addRecentSearch,
        addRecentViewed,

        resetSettings,
      }}
    >
      {children}
    </AppSettingsContext.Provider>
  );
};