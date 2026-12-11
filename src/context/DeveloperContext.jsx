import {
  createContext,
  useState,
  useCallback,
  useRef,
} from "react";

import {
  searchDevelopers,
  getDeveloperProfile,
  getDeveloperRepositories,
} from "../services/githubAPI";

export const DeveloperContext = createContext();

export const DeveloperProvider = ({ children }) => {
  const [developers, setDevelopers] = useState([]);
  const [selectedDeveloper, setSelectedDeveloper] = useState(null);
  const [repositories, setRepositories] = useState([]);

  // Separate loading states
  const [searchLoading, setSearchLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [repositoriesLoading, setRepositoriesLoading] = useState(false);

  // Separate error states
  const [searchError, setSearchError] = useState("");
  const [profileError, setProfileError] = useState("");
  const [repositoriesError, setRepositoriesError] = useState("");

  const [totalCount, setTotalCount] = useState(0);

  // Request tracking
  const searchRequestId = useRef(0);
  const profileRequestId = useRef(0);
  const repositoriesRequestId = useRef(0);

  // Combined loading state
  const loading =
    searchLoading || profileLoading || repositoriesLoading;

  // Combined error
  const error =
    searchError || profileError || repositoriesError;

  // Format API errors
  const getErrorMessage = (err, fallback) => {
    const status = err?.response?.status;

    if (status === 403 || status === 429) {
      return "GitHub API rate limit exceeded. Please wait before trying again.";
    }

    if (status === 404) {
      return "Developer not found.";
    }

    if (!err?.response) {
      return "Network error. Please check your internet connection.";
    }

    return err.response?.data?.message || fallback;
  };

  // Search developers
  const searchUsers = useCallback(async (username, page = 1) => {
    const requestId = ++searchRequestId.current;

    if (!username?.trim()) {
      setDevelopers([]);
      setTotalCount(0);
      setSearchError("");
      setSearchLoading(false);
      return;
    }

    try {
      setSearchLoading(true);
      setSearchError("");

      const response = await searchDevelopers(
        username.trim(),
        page
      );

      if (requestId !== searchRequestId.current) return;

      setDevelopers(
        Array.isArray(response?.items) ? response.items : []
      );

      setTotalCount(
        Number(response?.total_count) || 0
      );

    } catch (err) {
      if (requestId !== searchRequestId.current) return;

      console.error("Developer search error:", err);

      setSearchError(
        getErrorMessage(err, "Failed to search developers.")
      );

      setDevelopers([]);
      setTotalCount(0);

    } finally {
      if (requestId === searchRequestId.current) {
        setSearchLoading(false);
      }
    }
  }, []);

  // Fetch developer profile
  const fetchDeveloperProfile = useCallback(async (username) => {
    const requestId = ++profileRequestId.current;

    if (!username?.trim()) {
      setSelectedDeveloper(null);
      setProfileError("");
      setProfileLoading(false);
      return null;
    }

    try {
      setProfileLoading(true);
      setProfileError("");
      setSelectedDeveloper(null);

      const response = await getDeveloperProfile(
        username.trim()
      );

      if (requestId !== profileRequestId.current) return null;

      if (!response || !response.login) {
        throw new Error("Invalid developer profile response.");
      }

      setSelectedDeveloper(response);

      return response;

    } catch (err) {
      if (requestId !== profileRequestId.current) return null;

      console.error("Profile fetch error:", err);

      setProfileError(
        getErrorMessage(err, "Failed to fetch developer profile.")
      );

      setSelectedDeveloper(null);

      return null;

    } finally {
      if (requestId === profileRequestId.current) {
        setProfileLoading(false);
      }
    }
  }, []);

  // Fetch developer repositories
  const fetchRepositories = useCallback(async (username) => {
    const requestId = ++repositoriesRequestId.current;

    if (!username?.trim()) {
      setRepositories([]);
      setRepositoriesError("");
      setRepositoriesLoading(false);
      return;
    }

    try {
      setRepositoriesLoading(true);
      setRepositoriesError("");
      setRepositories([]);

      const response = await getDeveloperRepositories(
        username.trim()
      );

      if (requestId !== repositoriesRequestId.current) return;

      setRepositories(
        Array.isArray(response) ? response : []
      );

    } catch (err) {
      if (requestId !== repositoriesRequestId.current) return;

      console.error("Repository fetch error:", err);

      setRepositoriesError(
        getErrorMessage(err, "Failed to fetch repositories.")
      );

      setRepositories([]);

    } finally {
      if (requestId === repositoriesRequestId.current) {
        setRepositoriesLoading(false);
      }
    }
  }, []);

  return (
    <DeveloperContext.Provider
      value={{
        developers,
        selectedDeveloper,
        repositories,

        loading,
        searchLoading,
        profileLoading,
        repositoriesLoading,

        error,
        searchError,
        profileError,
        repositoriesError,

        totalCount,

        searchUsers,
        fetchDeveloperProfile,
        fetchRepositories,

        setSelectedDeveloper,
      }}
    >
      {children}
    </DeveloperContext.Provider>
  );
};