import { useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  MapPin,
  Building2,
  Link as LinkIcon,
  Users,
  BookOpen,
  GitFork,
  Star,
  Heart,
  ExternalLink,
  ArrowLeft,
  CalendarDays,
  Code2,
  LoaderCircle,
} from "lucide-react";

import { DeveloperContext } from "../context/DeveloperContext";
import { FavoritesContext } from "../context/FavoritesContext";
import { AppSettingsContext } from "../context/AppSettingsContext";

function DeveloperProfile() {
  const { username } = useParams();
  const navigate = useNavigate();

  const {
    selectedDeveloper,
    repositories,
    profileLoading,
    repositoriesLoading,
    error,
    fetchDeveloperProfile,
    fetchRepositories,
  } = useContext(DeveloperContext);

  const { addFavorite, removeFavorite, isFavorite } =
    useContext(FavoritesContext);

  const { theme, addRecentViewed } =
    useContext(AppSettingsContext);

  const isDark = theme === "dark";

  useEffect(() => {
    if (!username) return;

    fetchDeveloperProfile(username);
    fetchRepositories(username);
  }, [username, fetchDeveloperProfile, fetchRepositories]);

  useEffect(() => {
    if (
      selectedDeveloper &&
      selectedDeveloper.login === username
    ) {
      addRecentViewed(selectedDeveloper);
    }
  }, [selectedDeveloper, username, addRecentViewed]);

  const isCurrentDeveloper =
    selectedDeveloper?.login === username;

  const developer = isCurrentDeveloper
    ? selectedDeveloper
    : null;

  const favorite = developer
    ? isFavorite(developer.id)
    : false;

  const handleFavorite = () => {
    if (!developer) return;

    if (favorite) {
      removeFavorite(developer.id);
    } else {
      addFavorite(developer);
    }
  };

  const handleRetry = () => {
    fetchDeveloperProfile(username);
    fetchRepositories(username);
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric",
    });
  };

  const cardStyle = isDark
    ? "bg-[#151515] border-[#292929] text-white"
    : "bg-white border-[#DCE5EA] text-[#0A0A0A]";

  const mutedText = isDark
    ? "text-gray-400"
    : "text-gray-500";

  const inputSurface = isDark
    ? "border-[#292929] bg-[#0A0A0A]"
    : "border-[#DCE5EA] bg-[#F5F8FA]";

  // Profile Loading
  if (profileLoading && !developer) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <LoaderCircle
          className="animate-spin text-[#007BA7]"
          size={40}
        />

        <p className={`mt-4 text-sm ${mutedText}`}>
          Loading developer profile...
        </p>
      </div>
    );
  }

  // Profile Error
  if (error && !developer) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <h2 className="text-xl font-bold text-red-700">
          Unable to load developer
        </h2>

        <p className="mt-2 text-red-600">
          {error}
        </p>

        <button
          onClick={handleRetry}
          className="mt-5 rounded-xl bg-[#007BA7] px-5 py-2.5 text-white transition hover:bg-[#00658A]"
        >
          Try Again
        </button>

        <button
          onClick={() => navigate("/search")}
          className="ml-3 mt-5 rounded-xl border border-red-300 px-5 py-2.5 text-red-700"
        >
          Back to Search
        </button>
      </div>
    );
  }

  // Developer Not Found
  if (!developer) {
    return (
      <div className={`rounded-2xl border p-10 text-center ${cardStyle}`}>
        <h2 className="text-xl font-bold">
          Developer not found
        </h2>

        <button
          onClick={() => navigate("/search")}
          className="mt-5 rounded-xl bg-[#007BA7] px-5 py-3 text-white transition hover:bg-[#00658A]"
        >
          Back to Search
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-7">

      {/* Page Header */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate("/search")}
            className={`mb-3 flex items-center gap-2 text-sm ${mutedText} transition hover:text-[#007BA7]`}
          >
            <ArrowLeft size={17} />
            Back to Search
          </button>

          <h1 className={`text-3xl font-bold ${
            isDark ? "text-white" : "text-[#0A0A0A]"
          }`}>
            Developer Profile
          </h1>

          <p className={`mt-1 ${mutedText}`}>
            Explore developer information and activity.
          </p>
        </div>

        <button
          onClick={handleFavorite}
          className={`flex items-center gap-2 rounded-xl px-5 py-3 font-semibold transition ${
            favorite
              ? "bg-[#FF2D95]/10 text-[#FF2D95]"
              : "bg-[#007BA7] text-white hover:bg-[#00658A]"
          }`}
        >
          <Heart
            size={19}
            fill={favorite ? "currentColor" : "none"}
          />

          {favorite ? "Remove Favorite" : "Add to Favorites"}
        </button>
      </div>

      {/* Profile Information */}

      <div className={`rounded-3xl border p-6 md:p-8 ${cardStyle}`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-start">

          <img
            src={developer.avatar_url}
            alt={developer.login}
            className="h-32 w-32 rounded-3xl border-4 border-[#007BA7] object-cover"
          />

          <div className="flex-1">
            <h2 className="text-3xl font-bold">
              {developer.name || developer.login}
            </h2>

            <a
              href={developer.html_url}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center gap-2 text-[#007BA7] hover:underline"
            >
              @{developer.login}
              <ExternalLink size={15} />
            </a>

            <p className={`mt-4 leading-relaxed ${mutedText}`}>
              {developer.bio || "This developer has not added a bio yet."}
            </p>

            {/* Developer Details */}

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">

              {developer.location && (
                <span className={`flex items-center gap-2 ${mutedText}`}>
                  <MapPin size={17} />
                  {developer.location}
                </span>
              )}

              {developer.company && (
                <span className={`flex items-center gap-2 ${mutedText}`}>
                  <Building2 size={17} />
                  {developer.company}
                </span>
              )}

              {developer.blog && (
                <a
                  href={
                    developer.blog.startsWith("http")
                      ? developer.blog
                      : `https://${developer.blog}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-[#007BA7] hover:underline"
                >
                  <LinkIcon size={17} />
                  Website
                </a>
              )}

              <span className={`flex items-center gap-2 ${mutedText}`}>
                <CalendarDays size={17} />
                Joined {formatDate(developer.created_at)}
              </span>

            </div>

            <a
              href={developer.html_url}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#007BA7] px-5 py-3 font-semibold text-white transition hover:bg-[#00658A]"
            >
              View GitHub Profile
              <ExternalLink size={17} />
            </a>
          </div>
        </div>
      </div>

      {/* Statistics */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <ProfileStat
          title="Public Repositories"
          value={developer.public_repos}
          icon={BookOpen}
          isDark={isDark}
        />

        <ProfileStat
          title="Followers"
          value={developer.followers}
          icon={Users}
          isDark={isDark}
        />

        <ProfileStat
          title="Following"
          value={developer.following}
          icon={GitFork}
          isDark={isDark}
        />

        <ProfileStat
          title="Public Gists"
          value={developer.public_gists}
          icon={Code2}
          isDark={isDark}
        />

      </div>

      {/* Repository Overview */}

      <div className={`rounded-3xl border p-6 ${cardStyle}`}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

          <div>
            <h2 className="text-xl font-bold">
              Repository Overview
            </h2>

            <p className={`mt-1 text-sm ${mutedText}`}>
              Public repositories of @{developer.login}
            </p>
          </div>

          <button
            onClick={() => navigate(`/repositories/${developer.login}`)}
            className="flex items-center gap-2 rounded-xl bg-[#007BA7] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00658A]"
          >
            View All Repositories
            <ExternalLink size={15} />
          </button>
        </div>

        {/* Repository Loading */}

        {repositoriesLoading ? (

          <div className="flex flex-col items-center justify-center py-8">
            <LoaderCircle
              className="animate-spin text-[#007BA7]"
              size={30}
            />

            <p className={`mt-3 text-sm ${mutedText}`}>
              Loading repositories...
            </p>
          </div>

        ) : repositories.length > 0 ? (

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {repositories.slice(0, 4).map((repo) => (
              <div
                key={repo.id}
                className={`rounded-2xl border p-5 ${inputSurface}`}
              >
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 font-bold text-[#007BA7] hover:underline"
                >
                  <BookOpen size={17} />
                  {repo.name}
                  <ExternalLink size={13} />
                </a>

                <p className={`mt-3 text-sm ${mutedText}`}>
                  {repo.description || "No description available."}
                </p>

                <div className={`mt-5 flex flex-wrap gap-5 text-xs ${mutedText}`}>
                  <span className="flex items-center gap-1">
                    <Star size={15} className="text-[#FF2D95]" />
                    {repo.stargazers_count}
                  </span>

                  <span className="flex items-center gap-1">
                    <GitFork size={15} />
                    {repo.forks_count}
                  </span>

                  {repo.language && (
                    <span className="rounded-full bg-[#007BA7]/10 px-3 py-1 font-semibold text-[#007BA7]">
                      {repo.language}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

        ) : (

          <div className="py-8 text-center">
            <p className={mutedText}>
              {error
                ? "Unable to load repositories."
                : "No public repositories found."}
            </p>

            {error && (
              <button
                onClick={handleRetry}
                className="mt-3 text-sm font-semibold text-[#007BA7] hover:underline"
              >
                Retry loading
              </button>
            )}
          </div>

        )}
      </div>

    </div>
  );
}


// Reusable Statistics Card

function ProfileStat({ title, value, icon: Icon, isDark }) {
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
            {value ?? 0}
          </h3>
        </div>

        <div className="rounded-xl bg-[#FF2D95]/10 p-3 text-[#FF2D95]">
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
}

export default DeveloperProfile;