import { useMemo, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  Heart,
  Search,
  ExternalLink,
  Trash2,
  Code2,
  ArrowRight,
  UserRound,
} from "lucide-react";

import { FavoritesContext } from "../context/FavoritesContext";
import { AppSettingsContext } from "../context/AppSettingsContext";

function Favorites() {
  const navigate = useNavigate();

  const { favorites, removeFavorite } = useContext(FavoritesContext);
  const { theme } = useContext(AppSettingsContext);

  const isDark = theme === "dark";

  const [searchTerm, setSearchTerm] = useState("");

  const filteredFavorites = useMemo(() => {
    return favorites.filter((developer) =>
      developer.login.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [favorites, searchTerm]);

  const cardStyle = isDark
    ? "bg-[#151515] border-[#292929] text-white"
    : "bg-white border-[#DCE5EA] text-[#0A0A0A]";

  const mutedText = isDark
    ? "text-gray-400"
    : "text-gray-500";

  const openProfile = (username) => {
    navigate(`/developer/${username}`);
  };

  return (
    <div className="space-y-7">

      {/* Header */}

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold">
            Favorite Developers
          </h1>

          <p className={`mt-2 ${mutedText}`}>
            Your collection of saved GitHub developers.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-[#FF2D95]/20 bg-[#FF2D95]/10 px-5 py-3">

          <Heart
            size={21}
            className="text-[#FF2D95]"
            fill="currentColor"
          />

          <div>
            <p className="text-xs text-[#FF2D95]">
              Total Favorites
            </p>

            <p className="text-xl font-bold text-[#FF2D95]">
              {favorites.length}
            </p>
          </div>

        </div>

      </div>

      {/* Search */}

      <div className={`rounded-2xl border p-5 ${cardStyle}`}>

        <div className="relative">

          <Search
            size={19}
            className={`absolute left-4 top-1/2 -translate-y-1/2 ${mutedText}`}
          />

          <input
            type="text"
            placeholder="Search your favorite developers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full rounded-xl border py-3 pl-11 pr-4 outline-none transition focus:border-[#007BA7] focus:ring-2 focus:ring-[#007BA7]/20 ${
              isDark
                ? "border-[#292929] bg-[#0A0A0A] text-white placeholder:text-gray-500"
                : "border-[#DCE5EA] bg-[#F5F8FA] text-[#0A0A0A] placeholder:text-gray-400"
            }`}
          />

        </div>

        <p className={`mt-3 text-sm ${mutedText}`}>
          Showing {filteredFavorites.length} of {favorites.length} saved developers
        </p>

      </div>

      {/* Favorites Grid */}

      {filteredFavorites.length > 0 ? (

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

          {filteredFavorites.map((developer) => (

            <div
              key={developer.id}
              className={`group rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg ${cardStyle}`}
            >

              {/* Card Header */}

              <div className="flex items-start justify-between">

                <div className="flex items-center gap-3">

                  <img
                    src={developer.avatar_url}
                    alt={developer.login}
                    className="h-16 w-16 rounded-2xl border-2 border-[#007BA7] object-cover"
                  />

                  <div className="min-w-0">

                    <h3 className="truncate text-lg font-bold">
                      {developer.login}
                    </h3>

                    <p className={`text-sm ${mutedText}`}>
                      GitHub Developer
                    </p>

                  </div>

                </div>

                <button
                  onClick={() => removeFavorite(developer.id)}
                  title="Remove from favorites"
                  aria-label={`Remove ${developer.login} from favorites`}
                  className="rounded-xl bg-[#FF2D95]/10 p-2.5 text-[#FF2D95] transition hover:bg-[#FF2D95]/20"
                >
                  <Trash2 size={18} />
                </button>

              </div>

              {/* Developer Information */}

              <div className={`mt-5 rounded-xl p-4 ${
                isDark ? "bg-[#0A0A0A]" : "bg-[#F5F8FA]"
              }`}>

                <div className="flex items-center gap-2 text-sm">

                  <UserRound size={16} className="text-[#007BA7]" />

                  <span className={mutedText}>
                    Username:
                  </span>

                  <span className="font-semibold">
                    {developer.login}
                  </span>

                </div>

                <div className="mt-3 flex items-center gap-2 text-sm">

                  <Code2 size={16} className="text-[#007BA7]" />

                  <span className={mutedText}>
                    Account ID:
                  </span>

                  <span className="font-semibold">
                    {developer.id}
                  </span>

                </div>

              </div>

              {/* Actions */}

              <div className="mt-5 flex gap-3">

                <button
                  onClick={() => openProfile(developer.login)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#007BA7] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#00658A]"
                >
                  View Profile
                  <ArrowRight size={16} />
                </button>

                <a
                  href={developer.html_url}
                  target="_blank"
                  rel="noreferrer"
                  title="Open GitHub"
                  aria-label={`Open ${developer.login} on GitHub`}
                  className={`flex items-center justify-center rounded-xl border px-4 transition ${
                    isDark
                      ? "border-[#292929] hover:bg-[#292929]"
                      : "border-[#DCE5EA] hover:bg-[#F5F8FA]"
                  }`}
                >
                  <ExternalLink size={18} />
                </a>

              </div>

            </div>

          ))}

        </div>

      ) : (

        /* Empty State */

        <div className={`rounded-3xl border p-12 text-center ${cardStyle}`}>

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FF2D95]/10">

            {favorites.length === 0 ? (
              <Heart size={38} className="text-[#FF2D95]" />
            ) : (
              <Search size={38} className="text-[#007BA7]" />
            )}

          </div>

          <h2 className="mt-5 text-2xl font-bold">
            {favorites.length === 0
              ? "No Favorites Yet"
              : "No Developers Found"}
          </h2>

          <p className={`mx-auto mt-3 max-w-md ${mutedText}`}>
            {favorites.length === 0
              ? "You haven't saved any developers yet. Explore GitHub and add developers to your favorites."
              : "Try searching with a different username."}
          </p>

          {favorites.length === 0 ? (

            <button
              onClick={() => navigate("/search")}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#007BA7] px-6 py-3 font-semibold text-white transition hover:bg-[#00658A]"
            >
              <Search size={18} />
              Explore Developers
            </button>

          ) : (

            <button
              onClick={() => setSearchTerm("")}
              className="mt-6 rounded-xl bg-[#007BA7] px-6 py-3 font-semibold text-white transition hover:bg-[#00658A]"
            >
              Clear Search
            </button>

          )}

        </div>

      )}

    </div>
  );
}

export default Favorites;