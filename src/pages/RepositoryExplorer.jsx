import {
  useEffect,
  useMemo,
  useState,
  useContext,
} from "react";

import { useNavigate, useParams } from "react-router-dom";

import {
  Search,
  Star,
  GitFork,
  ArrowLeft,
  BookOpen,
  Filter,
  LoaderCircle,
} from "lucide-react";

import { DeveloperContext } from "../context/DeveloperContext";
import { AppSettingsContext } from "../context/AppSettingsContext";

import RepositoryCard from "../components/RepositoryCard";

function RepositoryExplorer() {
  const { username } = useParams();
  const navigate = useNavigate();

  const {
    repositories,
    loading,
    error,
    fetchRepositories,
  } = useContext(DeveloperContext);

  const { theme } = useContext(AppSettingsContext);

  const isDark = theme === "dark";

  const [usernameInput, setUsernameInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [sortBy, setSortBy] = useState("stars");

  // Fetch repositories
  useEffect(() => {
    if (username) {
      fetchRepositories(username);
    }
  }, [username, fetchRepositories]);

  // Username search
  const handleUsernameSearch = (e) => {
    e.preventDefault();

    const value = usernameInput.trim();

    if (!value) return;

    setUsernameInput("");
    setSearchTerm("");
    setSelectedLanguage("All");
    setSortBy("stars");

    navigate(`/repositories/${encodeURIComponent(value)}`);
  };

  // Available languages
  const languages = useMemo(() => {
    const uniqueLanguages = repositories
      .map((repo) => repo.language)
      .filter(Boolean);

    return ["All", ...new Set(uniqueLanguages)];
  }, [repositories]);

  // Search, filter and sort
  const filteredRepositories = useMemo(() => {
    let result = [...repositories];

    if (searchTerm.trim()) {
      result = result.filter((repo) =>
        repo.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }

    if (selectedLanguage !== "All") {
      result = result.filter(
        (repo) => repo.language === selectedLanguage
      );
    }

    if (sortBy === "stars") {
      result.sort(
        (a, b) => b.stargazers_count - a.stargazers_count
      );
    } else if (sortBy === "forks") {
      result.sort(
        (a, b) => b.forks_count - a.forks_count
      );
    } else if (sortBy === "updated") {
      result.sort(
        (a, b) =>
          new Date(b.updated_at) - new Date(a.updated_at)
      );
    } else if (sortBy === "name") {
      result.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    return result;
  }, [repositories, searchTerm, selectedLanguage, sortBy]);

  // Statistics
  const totalStars = repositories.reduce(
    (total, repo) => total + (repo.stargazers_count || 0),
    0
  );

  const totalForks = repositories.reduce(
    (total, repo) => total + (repo.forks_count || 0),
    0
  );

  // Theme styles
  const cardStyle = isDark
    ? "bg-[#151515] border-[#292929] text-white"
    : "bg-white border-[#DCE5EA] text-[#0A0A0A]";

  const mutedText = isDark
    ? "text-gray-400"
    : "text-gray-500";

  const inputStyle = isDark
    ? "border-[#292929] bg-[#0A0A0A] text-white placeholder:text-gray-500"
    : "border-[#DCE5EA] bg-[#F5F8FA] text-[#0A0A0A] placeholder:text-gray-400";

  // Username entry screen
  if (!username) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center">

        <div className={`w-full max-w-xl rounded-3xl border p-8 text-center shadow-sm ${cardStyle}`}>

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#007BA7]/10 text-[#007BA7]">
            <BookOpen size={32} />
          </div>

          <h1 className="mt-5 text-2xl font-bold">
            Repository Explorer
          </h1>

          <p className={`mt-3 text-sm ${mutedText}`}>
            Enter a GitHub username to explore their public repositories.
          </p>

          <form
            onSubmit={handleUsernameSearch}
            className="mt-7 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="Enter GitHub username..."
              className={`min-w-0 flex-1 rounded-xl border px-4 py-3 outline-none transition focus:border-[#007BA7] focus:ring-2 focus:ring-[#007BA7]/20 ${inputStyle}`}
            />

            <button
              type="submit"
              disabled={!usernameInput.trim()}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#007BA7] px-5 py-3 font-semibold text-white transition hover:bg-[#00658A] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Search size={18} />
              Explore
            </button>
          </form>

        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">

      {/* Header */}

      <div>
        <button
          onClick={() => navigate(`/developer/${username}`)}
          className={`mb-3 flex items-center gap-2 text-sm ${mutedText} transition hover:text-[#007BA7]`}
        >
          <ArrowLeft size={17} />
          Back to Developer Profile
        </button>

        <h1 className="text-3xl font-bold">
          Repository Explorer
        </h1>

        <p className={`mt-2 ${mutedText}`}>
          Explore public repositories belonging to @{username}.
        </p>
      </div>

      {/* Statistics */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <RepositoryStat
          title="Total Repositories"
          value={repositories.length}
          icon={BookOpen}
          isDark={isDark}
        />

        <RepositoryStat
          title="Total Stars"
          value={totalStars.toLocaleString("en-IN")}
          icon={Star}
          isDark={isDark}
        />

        <RepositoryStat
          title="Total Forks"
          value={totalForks.toLocaleString("en-IN")}
          icon={GitFork}
          isDark={isDark}
        />

      </div>

      {/* Search and Filters */}

      <div className={`rounded-2xl border p-5 ${cardStyle}`}>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

          {/* Search */}

          <div className="relative">
            <Search
              size={19}
              className={`absolute left-4 top-1/2 -translate-y-1/2 ${mutedText}`}
            />

            <input
              type="text"
              placeholder="Search repositories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full rounded-xl border py-3 pl-11 pr-4 outline-none transition focus:border-[#007BA7] focus:ring-2 focus:ring-[#007BA7]/20 ${inputStyle}`}
            />
          </div>

          {/* Language Filter */}

          <div className="relative">
            <Filter
              size={17}
              className={`absolute left-4 top-1/2 -translate-y-1/2 ${mutedText}`}
            />

            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className={`w-full appearance-none rounded-xl border py-3 pl-11 pr-4 outline-none transition focus:border-[#007BA7] ${inputStyle}`}
            >
              {languages.map((language) => (
                <option key={language} value={language}>
                  {language === "All"
                    ? "All Languages"
                    : language}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={`rounded-xl border px-4 py-3 outline-none transition focus:border-[#007BA7] ${inputStyle}`}
          >
            <option value="stars">Sort by Stars</option>
            <option value="forks">Sort by Forks</option>
            <option value="updated">Recently Updated</option>
            <option value="name">Repository Name</option>
          </select>

        </div>

        <p className={`mt-4 text-sm ${mutedText}`}>
          Showing {filteredRepositories.length} of{" "}
          {repositories.length} repositories
        </p>

      </div>

      {/* Loading */}

      {loading && (
        <div className="flex flex-col items-center justify-center py-12">
          <LoaderCircle
            size={38}
            className="animate-spin text-[#007BA7]"
          />

          <p className={`mt-3 text-sm ${mutedText}`}>
            Loading repositories...
          </p>
        </div>
      )}

      {/* Error */}

      {!loading && error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">

          <p className="font-semibold text-red-700">
            {error}
          </p>

          <button
            onClick={() => fetchRepositories(username)}
            className="mt-4 rounded-xl bg-[#007BA7] px-5 py-2.5 text-white transition hover:bg-[#00658A]"
          >
            Try Again
          </button>

        </div>
      )}

      {/* Repository Cards */}

      {!loading &&
        !error &&
        filteredRepositories.length > 0 && (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

            {filteredRepositories.map((repo) => (
              <RepositoryCard
                key={repo.id}
                repo={repo}
                isDark={isDark}
              />
            ))}

          </div>
        )}

      {/* Empty State */}

      {!loading &&
        !error &&
        filteredRepositories.length === 0 && (
          <div className={`rounded-2xl border p-12 text-center ${cardStyle}`}>

            <BookOpen
              size={45}
              className="mx-auto text-[#007BA7]"
            />

            <h3 className="mt-4 text-xl font-bold">
              No repositories found
            </h3>

            <p className={`mt-2 ${mutedText}`}>
              Try changing your search term or language filter.
            </p>

            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedLanguage("All");
              }}
              className="mt-5 rounded-xl bg-[#007BA7] px-5 py-2.5 text-white transition hover:bg-[#00658A]"
            >
              Clear Filters
            </button>

          </div>
        )}

    </div>
  );
}


// Repository Statistics Component

function RepositoryStat({ title, value, icon: Icon, isDark }) {
  return (
    <div
      className={`rounded-2xl border p-5 transition hover:-translate-y-1 hover:shadow-lg ${
        isDark
          ? "border-[#292929] bg-[#151515] text-white"
          : "border-[#DCE5EA] bg-white text-[#0A0A0A]"
      }`}
    >

      <div className="flex items-center justify-between">

        <div>
          <p className={`text-sm ${
            isDark ? "text-gray-400" : "text-gray-500"
          }`}>
            {title}
          </p>

          <h3 className="mt-2 text-3xl font-bold">
            {value}
          </h3>
        </div>

        <div className="rounded-xl bg-[#FF2D95]/10 p-3 text-[#FF2D95]">
          <Icon size={23} />
        </div>

      </div>

    </div>
  );
}

export default RepositoryExplorer;