import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  Users,
  Heart,
  Eye,
  Search,
  ArrowUpRight,
  Code2,
} from "lucide-react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import StatCard from "../components/StatCard";

import { FavoritesContext } from "../context/FavoritesContext";
import { AppSettingsContext } from "../context/AppSettingsContext";
import { DeveloperContext } from "../context/DeveloperContext";

function Dashboard() {
  const navigate = useNavigate();

  const { favorites } = useContext(FavoritesContext);

  const {
    recentSearches,
    recentViewed,
    theme,
  } = useContext(AppSettingsContext);

  const { totalCount } = useContext(DeveloperContext);

  const isDark = theme === "dark";

  // Dashboard analytics
  const analyticsData = [
    {
      name: "Searches",
      value: recentSearches.length,
    },
    {
      name: "Favorites",
      value: favorites.length,
    },
    {
      name: "Viewed",
      value: recentViewed.length,
    },
  ];

  const chartColors = ["#007BA7", "#FF2D95", "#64748B"];

  const filteredAnalytics = analyticsData.filter(
    (item) => item.value > 0
  );

  const hasActivity = filteredAnalytics.length > 0;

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

  const quickActionStyle = isDark
    ? "text-white"
    : "text-[#0A0A0A]";

  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className={`text-3xl font-bold ${headingStyle}`}>
            Dashboard
          </h1>

          <p className={`mt-2 ${mutedStyle}`}>
            Welcome to your GitHub Developer Explorer.
            Explore developers and discover amazing projects.
          </p>
        </div>

        <button
          onClick={() => navigate("/search")}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#007BA7] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#00658A]"
        >
          <Search size={18} />
          Explore Developers
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Search Results"
          value={totalCount.toLocaleString("en-IN")}
          subtitle="Results from latest API search"
          icon={Users}
          color="bg-[#007BA7]/10 text-[#007BA7]"
        />

        <StatCard
          title="Favourite Developers"
          value={favorites.length}
          subtitle="Saved in your collection"
          icon={Heart}
          color="bg-[#FF2D95]/10 text-[#FF2D95]"
        />

        <StatCard
          title="Recent Searches"
          value={recentSearches.length}
          subtitle="Latest 5 search terms"
          icon={Search}
          color="bg-[#007BA7]/10 text-[#007BA7]"
        />

        <StatCard
          title="Recently Viewed"
          value={recentViewed.length}
          subtitle="Latest 5 developer profiles"
          icon={Eye}
          color="bg-[#FF2D95]/10 text-[#FF2D95]"
        />

      </div>

      {/* Analytics and Quick Actions */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Analytics */}
        <div
          className={`rounded-2xl border p-6 shadow-sm xl:col-span-2 ${cardStyle}`}
        >
          <div className="mb-5">
            <h2 className={`text-lg font-bold ${headingStyle}`}>
              Developer Activity
            </h2>

            <p className={`mt-1 text-sm ${mutedStyle}`}>
              Overview of your recent application activity
            </p>
          </div>

          {hasActivity ? (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={filteredAnalytics}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={100}
                    paddingAngle={5}
                  >
                    {filteredAnalytics.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={
                          chartColors[
                            analyticsData.findIndex(
                              (item) => item.name === entry.name
                            )
                          ]
                        }
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? "#151515" : "#FFFFFF",
                      border: `1px solid ${isDark ? "#292929" : "#DCE5EA"}`,
                      borderRadius: "12px",
                      color: isDark ? "#FFFFFF" : "#0A0A0A",
                    }}
                  />

                  <Legend
                    formatter={(value) => (
                      <span style={{ color: isDark ? "#D4D4D8" : "#475569" }}>
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-72 flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-[#007BA7]/10 p-5">
                <Code2 size={35} className="text-[#007BA7]" />
              </div>

              <h3 className={`font-semibold ${headingStyle}`}>
                No activity yet
              </h3>

              <p className={`mt-2 max-w-xs text-sm ${mutedStyle}`}>
                Search for GitHub developers to see your activity analytics.
              </p>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className={`rounded-2xl border p-6 shadow-sm ${cardStyle}`}>
          <h2 className={`text-lg font-bold ${headingStyle}`}>
            Quick Actions
          </h2>

          <p className={`mt-1 text-sm ${mutedStyle}`}>
            Explore your developer tools
          </p>

          <div className="mt-6 space-y-3">

            {/* Search Developers */}
            <button
              onClick={() => navigate("/search")}
              className="flex w-full items-center justify-between rounded-xl bg-[#007BA7]/10 p-4 text-left transition hover:bg-[#007BA7]/20"
            >
              <div className="flex items-center gap-3">
                <Search className="text-[#007BA7]" />

                <span className={`text-sm font-semibold ${quickActionStyle}`}>
                  Search Developers
                </span>
              </div>

              <ArrowUpRight size={18} className="text-[#007BA7]" />
            </button>

            {/* Favorites */}
            <button
              onClick={() => navigate("/favorites")}
              className="flex w-full items-center justify-between rounded-xl bg-[#FF2D95]/10 p-4 text-left transition hover:bg-[#FF2D95]/20"
            >
              <div className="flex items-center gap-3">
                <Heart className="text-[#FF2D95]" />

                <span className={`text-sm font-semibold ${quickActionStyle}`}>
                  My Favorites
                </span>
              </div>

              <ArrowUpRight size={18} className="text-[#FF2D95]" />
            </button>

            {/* Compare Developers */}
            <button
              onClick={() => navigate("/compare")}
              className={`flex w-full items-center justify-between rounded-xl p-4 text-left transition ${
                isDark
                  ? "bg-[#292929] hover:bg-[#383838]"
                  : "bg-[#F5F8FA] hover:bg-[#DCE5EA]"
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className="text-[#007BA7]" />

                <span className={`text-sm font-semibold ${quickActionStyle}`}>
                  Compare Developers
                </span>
              </div>

              <ArrowUpRight size={18} className="text-[#007BA7]" />
            </button>

          </div>
        </div>
      </div>

      {/* Recently Viewed Developers */}
      <div className={`rounded-2xl border p-6 shadow-sm ${cardStyle}`}>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className={`text-lg font-bold ${headingStyle}`}>
              Recently Viewed Developers
            </h2>

            <p className={`mt-1 text-sm ${mutedStyle}`}>
              Your recently explored GitHub profiles
            </p>
          </div>

          <Eye size={22} className="text-[#007BA7]" />
        </div>

        {recentViewed.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentViewed.map((developer) => (
              <div
                key={developer.id}
                onClick={() => navigate(`/developer/${developer.login}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    navigate(`/developer/${developer.login}`);
                  }
                }}
                role="button"
                tabIndex={0}
                className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition hover:shadow-md ${
                  isDark
                    ? "border-[#292929] hover:bg-[#292929]"
                    : "border-[#DCE5EA] hover:bg-[#F5F8FA]"
                }`}
              >
                <img
                  src={developer.avatar_url}
                  alt={developer.login}
                  className="h-12 w-12 rounded-full border-2 border-[#007BA7] object-cover"
                />

                <div className="min-w-0 flex-1">
                  <h3 className={`truncate text-sm font-bold ${headingStyle}`}>
                    {developer.name || developer.login}
                  </h3>

                  <p className={`text-xs ${mutedStyle}`}>
                    @{developer.login}
                  </p>
                </div>

                <ArrowUpRight size={17} className="text-[#FF2D95]" />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center">
            <Code2
              size={35}
              className="mx-auto text-[#007BA7]"
            />

            <p className={`mt-3 text-sm ${mutedStyle}`}>
              No developers viewed yet.
            </p>

            <button
              onClick={() => navigate("/search")}
              className="mt-3 text-sm font-semibold text-[#007BA7] hover:text-[#FF2D95] hover:underline"
            >
              Start exploring
            </button>
          </div>
        )}
      </div>

      {/* Recent Searches */}
      <div className={`rounded-2xl border p-6 shadow-sm ${cardStyle}`}>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className={`text-lg font-bold ${headingStyle}`}>
              Recent Searches
            </h2>

            <p className={`mt-1 text-sm ${mutedStyle}`}>
              Your latest GitHub search terms
            </p>
          </div>

          <Search size={21} className="text-[#007BA7]" />
        </div>

        {recentSearches.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {recentSearches.map((username, index) => (
              <button
                key={`${username}-${index}`}
                onClick={() =>
                  navigate(`/search?q=${encodeURIComponent(username)}`)
                }
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm transition ${
                  isDark
                    ? "border-[#292929] text-gray-200 hover:bg-[#292929]"
                    : "border-[#DCE5EA] text-[#0A0A0A] hover:bg-[#F5F8FA]"
                }`}
              >
                <Search size={15} className="text-[#007BA7]" />

                {username}

                <ArrowUpRight size={15} className="text-[#FF2D95]" />
              </button>
            ))}
          </div>
        ) : (
          <p className={`py-6 text-center text-sm ${mutedStyle}`}>
            No recent searches available.
          </p>
        )}
      </div>

    </div>
  );
}

export default Dashboard;