import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  Heart,
  Users,
  BookOpen,
  ExternalLink,
  Code2,
} from "lucide-react";

import { DeveloperContext } from "../context/DeveloperContext";
import { FavoritesContext } from "../context/FavoritesContext";
import { AppSettingsContext } from "../context/AppSettingsContext";

function DeveloperCard({ developer, viewMode = "grid" }) {
  const navigate = useNavigate();

  const {
    addFavorite,
    removeFavorite,
    isFavorite,
  } = useContext(FavoritesContext);

  const { addRecentViewed, theme } = useContext(AppSettingsContext);
  const { setSelectedDeveloper } = useContext(DeveloperContext);

  const favorite = isFavorite(developer.id);
  const isList = viewMode === "list";
  const isDark = theme === "dark";

  const cardStyle = isDark
    ? "border-[#292929] bg-[#151515] text-white"
    : "border-[#DCE5EA] bg-white text-[#0A0A0A]";

  const mutedText = isDark ? "text-gray-400" : "text-gray-500";

  const handleFavorite = () => {
    if (favorite) {
      removeFavorite(developer.id);
    } else {
      addFavorite(developer);
    }
  };

  const handleViewProfile = () => {
    setSelectedDeveloper(developer);
    addRecentViewed(developer);
    navigate(`/developer/${developer.login}`);
  };

  return (
    <div
      className={`group rounded-2xl border p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
        cardStyle
      } ${
        isList
          ? "flex flex-col gap-5 sm:flex-row sm:items-center"
          : ""
      }`}
    >
      {/* Avatar and Favorite */}
      <div
        className={`flex items-start justify-between ${
          isList ? "sm:w-20 sm:shrink-0" : ""
        }`}
      >
        <img
          src={developer.avatar_url}
          alt={developer.login}
          className="h-16 w-16 rounded-2xl border-2 border-[#007BA7] object-cover"
        />

        <button
          onClick={handleFavorite}
          title={favorite ? "Remove from favorites" : "Add to favorites"}
          className={`rounded-xl p-2.5 transition ${
            favorite
              ? "bg-[#FF2D95]/15 text-[#FF2D95]"
              : isDark
                ? "bg-[#292929] text-gray-400 hover:text-[#FF2D95]"
                : "bg-[#F5F8FA] text-gray-500 hover:bg-[#FF2D95]/10 hover:text-[#FF2D95]"
          }`}
        >
          <Heart
            size={20}
            fill={favorite ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Developer Information */}
      <div className={isList ? "min-w-0 flex-1" : "mt-5 min-w-0"}>
        <h3 className="truncate text-lg font-bold">
          {developer.login}
        </h3>

        <p className="text-sm text-[#007BA7]">
          @{developer.login}
        </p>

        <p className={`mt-3 text-sm leading-5 ${mutedText}`}>
          GitHub developer profile. View their profile for more information.
        </p>
      </div>

      {/* Developer Statistics */}
      <div
        className={`grid grid-cols-3 gap-2 border-y py-4 ${
          isDark ? "border-[#292929]" : "border-[#DCE5EA]"
        } ${
          isList
            ? "sm:w-64 sm:shrink-0 sm:border-y-0 sm:border-x sm:px-4"
            : "mt-5"
        }`}
      >
        <div className="text-center">
          <Users size={17} className="mx-auto mb-1 text-[#007BA7]" />

          <p className="text-lg font-bold">--</p>

          <p className={`text-xs ${mutedText}`}>Followers</p>
        </div>

        <div className="text-center">
          <Users size={17} className="mx-auto mb-1 text-[#FF2D95]" />

          <p className="text-lg font-bold">--</p>

          <p className={`text-xs ${mutedText}`}>Following</p>
        </div>

        <div className="text-center">
          <BookOpen size={17} className="mx-auto mb-1 text-[#007BA7]" />

          <p className="text-lg font-bold">--</p>

          <p className={`text-xs ${mutedText}`}>Repositories</p>
        </div>
      </div>

      {/* Actions */}
      <div
        className={`flex items-center gap-2 ${
          isList ? "sm:w-44 sm:shrink-0" : "mt-5"
        }`}
      >
        <button
          onClick={handleViewProfile}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#007BA7] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#00658A]"
        >
          View Profile
          <ExternalLink size={16} />
        </button>

        <a
          href={developer.html_url}
          target="_blank"
          rel="noopener noreferrer"
          title="Open GitHub"
          className={`rounded-xl border p-3 text-[#FF2D95] transition hover:bg-[#FF2D95]/10 ${
            isDark ? "border-[#292929]" : "border-[#DCE5EA]"
          }`}
        >
          <Code2 size={18} />
        </a>
      </div>
    </div>
  );
}

export default DeveloperCard;