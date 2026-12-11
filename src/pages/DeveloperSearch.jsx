import { useState, useEffect, useContext } from "react";
import { useSearchParams } from "react-router-dom";

import {
  Search,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  Code2,
} from "lucide-react";

import DeveloperCard from "../components/DeveloperCard";
import useDebounce from "../hooks/useDebounce";

import { DeveloperContext } from "../context/DeveloperContext";
import { AppSettingsContext } from "../context/AppSettingsContext";

function DeveloperSearch() {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") || "";

  const currentPage = Math.min(
    100,
    Math.max(1, Number(searchParams.get("page")) || 1)
  );

  const [searchTerm, setSearchTerm] = useState(query);

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const {
    developers,
    searchLoading,
    searchError,
    totalCount,
    searchUsers,
  } = useContext(DeveloperContext);

  const {
    addRecentSearch,
    viewMode,
    theme,
  } = useContext(AppSettingsContext);

  const isDark = theme === "dark";

  const totalPages = Math.min(
    Math.ceil(totalCount / 10),
    100
  );

  const isSearchPending = searchTerm.trim() !== query;

  // Theme styles
  const cardStyle = isDark
    ? "border-[#292929] bg-[#151515]"
    : "border-[#DCE5EA] bg-white";

  const headingStyle = isDark
    ? "text-white"
    : "text-[#0A0A0A]";

  const mutedStyle = isDark
    ? "text-gray-400"
    : "text-gray-500";

  // Update URL after typing stops
  useEffect(() => {
    const value = debouncedSearchTerm.trim();

    if (value === query) return;

    if (!value) {
      setSearchParams({});
      return;
    }

    setSearchParams({
      q: value,
      page: "1",
    });
  }, [debouncedSearchTerm, query, setSearchParams]);

  // Fetch developers whenever URL query or page changes
  useEffect(() => {
    setSearchTerm(query);

    if (query.trim()) {
      searchUsers(query, currentPage);

      if (currentPage === 1) {
        addRecentSearch(query);
      }
    } else {
      searchUsers("", 1);
    }
  }, [
    query,
    currentPage,
    searchUsers,
    addRecentSearch,
  ]);

  // Handle Search
  const handleSearch = (e) => {
    e.preventDefault();

    const value = searchTerm.trim();

    if (!value) {
      setSearchParams({});
      return;
    }

    setSearchParams({
      q: value,
      page: "1",
    });
  };

  // Pagination
  const changePage = (page) => {
    if (
      page < 1 ||
      page > totalPages ||
      page > 100
    ) {
      return;
    }

    setSearchParams({
      q: query,
      page: String(page),
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div>
        <h1 className={`text-3xl font-bold ${headingStyle}`}>
          Developer Search
        </h1>

        <p className={`mt-2 text-sm ${mutedStyle}`}>
          Discover GitHub developers, explore their profiles and find amazing talent.
        </p>
      </div>

      {/* Search Box */}
      <div className={`rounded-2xl border p-6 shadow-sm ${cardStyle}`}>
        <form
          onSubmit={handleSearch}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <div
            className={`flex flex-1 items-center gap-3 rounded-xl border px-4 py-3 ${
              isDark
                ? "border-[#292929] bg-[#0A0A0A]"
                : "border-[#DCE5EA] bg-[#F5F8FA]"
            }`}
          >
            <Search
              size={20}
              className="shrink-0 text-[#007BA7]"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Enter GitHub username..."
              aria-label="Search GitHub developers"
              className={`w-full bg-transparent text-sm outline-none ${
                isDark
                  ? "text-white placeholder:text-gray-500"
                  : "text-[#0A0A0A] placeholder:text-gray-400"
              }`}
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="text-xs font-semibold text-[#FF2D95] hover:opacity-75"
              >
                Clear
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={searchLoading || !searchTerm.trim()}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#007BA7] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#00658A] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {searchLoading ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : (
              <Search size={18} />
            )}

            Search Developers
          </button>
        </form>
      </div>

      {/* Search Results Heading */}
      {query && !isSearchPending && (
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className={`text-xl font-bold ${headingStyle}`}>
              Search Results
            </h2>

            <p className={`mt-1 text-sm ${mutedStyle}`}>
              Showing results for{" "}
              <span className="font-semibold text-[#007BA7]">
                "{query}"
              </span>
            </p>
          </div>

          {!searchLoading && !searchError && (
            <p className={`text-sm ${mutedStyle}`}>
              {totalCount.toLocaleString("en-IN")} developers found
            </p>
          )}
        </div>
      )}

      {/* Pending Search */}
      {isSearchPending && (
        <div className={`flex items-center justify-center gap-3 rounded-2xl border py-8 ${cardStyle}`}>
          <LoaderCircle
            size={22}
            className="animate-spin text-[#007BA7]"
          />

          <p className={`text-sm ${mutedStyle}`}>
            Updating search...
          </p>
        </div>
      )}

      {/* Loading */}
      {!isSearchPending && searchLoading && (
        <div className={`flex flex-col items-center justify-center rounded-2xl border py-20 ${cardStyle}`}>
          <LoaderCircle
            size={38}
            className="animate-spin text-[#007BA7]"
          />

          <p className={`mt-4 text-sm font-medium ${headingStyle}`}>
            Searching GitHub developers...
          </p>
        </div>
      )}

      {/* Error */}
      {!isSearchPending && !searchLoading && searchError && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-center">
          <p className="font-semibold text-red-500">
            Something went wrong!
          </p>

          <p className="mt-2 text-sm text-red-400">
            {searchError}
          </p>

          <button
            onClick={() => searchUsers(query, currentPage)}
            className="mt-4 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Developer Results */}
      {!isSearchPending &&
        !searchLoading &&
        !searchError &&
        developers.length > 0 && (
          <>
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
                  : "flex flex-col gap-4"
              }
            >
              {developers.map((developer) => (
                <DeveloperCard
                  key={developer.id}
                  developer={developer}
                  viewMode={viewMode}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-3 pt-5">
                <button
                  onClick={() => changePage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40 ${
                    isDark
                      ? "border-[#292929] bg-[#151515] text-white hover:bg-[#292929]"
                      : "border-[#DCE5EA] bg-white text-[#0A0A0A] hover:bg-[#F5F8FA]"
                  }`}
                >
                  <ChevronLeft size={18} />
                  Previous
                </button>

                <span className="rounded-xl bg-[#007BA7]/10 px-4 py-2.5 text-sm font-semibold text-[#007BA7]">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  onClick={() => changePage(currentPage + 1)}
                  disabled={currentPage >= totalPages}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40 ${
                    isDark
                      ? "border-[#292929] bg-[#151515] text-white hover:bg-[#292929]"
                      : "border-[#DCE5EA] bg-white text-[#0A0A0A] hover:bg-[#F5F8FA]"
                  }`}
                >
                  Next
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </>
        )}

      {/* No Results */}
      {!isSearchPending &&
        !searchLoading &&
        !searchError &&
        query &&
        developers.length === 0 && (
          <div className={`rounded-2xl border py-20 text-center ${cardStyle}`}>
            <Search
              size={42}
              className="mx-auto text-[#FF2D95]"
            />

            <h3 className={`mt-4 text-lg font-bold ${headingStyle}`}>
              No developers found
            </h3>

            <p className={`mt-2 text-sm ${mutedStyle}`}>
              Try searching with a different GitHub username.
            </p>
          </div>
        )}

      {/* Initial State */}
      {!query &&
        !searchTerm.trim() &&
        !searchLoading && (
          <div className={`rounded-2xl border py-20 text-center ${cardStyle}`}>
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#007BA7]/10">
              <Code2
                size={40}
                className="text-[#007BA7]"
              />
            </div>

            <h3 className={`mt-5 text-xl font-bold ${headingStyle}`}>
              Explore the GitHub Community
            </h3>

            <p className={`mx-auto mt-2 max-w-md text-sm ${mutedStyle}`}>
              Search for developers by username and discover their GitHub profiles, followers and repositories.
            </p>
          </div>
        )}

    </div>
  );
}

export default DeveloperSearch;