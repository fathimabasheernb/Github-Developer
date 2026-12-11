import { useState, useContext } from "react";

import {
  GitCompareArrows,
  Search,
  Users,
  BookOpen,
  Code2,
  GitFork,
  ExternalLink,
  LoaderCircle,
  Trophy,
  X,
} from "lucide-react";

import { getDeveloperProfile } from "../services/githubAPI";
import { AppSettingsContext } from "../context/AppSettingsContext";

function Compare() {
  const { theme } = useContext(AppSettingsContext);
  const isDark = theme === "dark";

  const [username1, setUsername1] = useState("");
  const [username2, setUsername2] = useState("");

  const [developer1, setDeveloper1] = useState(null);
  const [developer2, setDeveloper2] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const cardStyle = isDark
    ? "bg-[#151515] border-[#292929] text-white"
    : "bg-white border-[#DCE5EA] text-[#0A0A0A]";

  const mutedText = isDark
    ? "text-gray-400"
    : "text-gray-500";

  const inputStyle = isDark
    ? "border-[#292929] bg-[#0A0A0A] text-white placeholder:text-gray-500"
    : "border-[#DCE5EA] bg-[#F5F8FA] text-[#0A0A0A] placeholder:text-gray-400";

  const compareDevelopers = async (e) => {
    e.preventDefault();

    if (!username1.trim() || !username2.trim()) {
      setError("Please enter both GitHub usernames.");
      return;
    }

    if (
      username1.trim().toLowerCase() ===
      username2.trim().toLowerCase()
    ) {
      setError("Please enter two different usernames.");
      return;
    }

    setLoading(true);
    setError("");
    setDeveloper1(null);
    setDeveloper2(null);

    try {
      const [response1, response2] = await Promise.all([
        getDeveloperProfile(username1.trim()),
        getDeveloperProfile(username2.trim()),
      ]);

      setDeveloper1(response1);
      setDeveloper2(response2);
    } catch (err) {
      if (err.response?.status === 404) {
        setError("One or both GitHub usernames were not found.");
      } else if (err.response?.status === 403) {
        setError("GitHub API rate limit reached. Please try again later.");
      } else {
        setError("Unable to compare developers. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const clearComparison = () => {
    setUsername1("");
    setUsername2("");
    setDeveloper1(null);
    setDeveloper2(null);
    setError("");
  };

  const metrics = [
    {
      title: "Followers",
      key: "followers",
      icon: Users,
    },
    {
      title: "Following",
      key: "following",
      icon: GitFork,
    },
    {
      title: "Public Repositories",
      key: "public_repos",
      icon: BookOpen,
    },
    {
      title: "Public Gists",
      key: "public_gists",
      icon: Code2,
    },
  ];

  const getWinner = (first, second) => {
    if (first > second) return 1;
    if (second > first) return 2;
    return 0;
  };

  const developer1Wins = developer1 && developer2
    ? metrics.filter(
        (metric) =>
          (developer1[metric.key] || 0) >
          (developer2[metric.key] || 0)
      ).length
    : 0;

  const developer2Wins = developer1 && developer2
    ? metrics.filter(
        (metric) =>
          (developer2[metric.key] || 0) >
          (developer1[metric.key] || 0)
      ).length
    : 0;

  const overallWinner =
    developer1Wins > developer2Wins
      ? developer1
      : developer2Wins > developer1Wins
        ? developer2
        : null;

  return (
    <div className="space-y-7">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Developer Comparison
        </h1>

        <p className={`mt-2 ${mutedText}`}>
          Compare GitHub developers and explore their statistics.
        </p>
      </div>

      {/* Comparison Form */}
      <div className={`rounded-3xl border p-6 md:p-8 ${cardStyle}`}>

        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-[#007BA7]/10 p-3 text-[#007BA7]">
            <GitCompareArrows size={24} />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Select Developers
            </h2>

            <p className={`text-sm ${mutedText}`}>
              Enter two GitHub usernames to start comparing.
            </p>
          </div>
        </div>

        <form onSubmit={compareDevelopers}>

          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr]">

            <div>
              <label className="mb-2 block text-sm font-semibold">
                First Developer
              </label>

              <input
                type="text"
                value={username1}
                onChange={(e) => setUsername1(e.target.value)}
                placeholder="Enter first username"
                aria-label="First GitHub username"
                className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:border-[#007BA7] focus:ring-2 focus:ring-[#007BA7]/20 ${inputStyle}`}
              />
            </div>

            <div className="flex justify-center pt-5">
              <div className="rounded-full bg-[#FF2D95]/10 p-3 text-[#FF2D95]">
                <GitCompareArrows size={22} />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Second Developer
              </label>

              <input
                type="text"
                value={username2}
                onChange={(e) => setUsername2(e.target.value)}
                placeholder="Enter second username"
                aria-label="Second GitHub username"
                className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:border-[#007BA7] focus:ring-2 focus:ring-[#007BA7]/20 ${inputStyle}`}
              />
            </div>

          </div>

          {error && (
            <p className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-500">
              {error}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">

            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 rounded-xl bg-[#007BA7] px-6 py-3 font-semibold text-white transition hover:bg-[#00658A] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <LoaderCircle size={19} className="animate-spin" />
              ) : (
                <Search size={19} />
              )}

              {loading ? "Comparing..." : "Compare Developers"}
            </button>

            <button
              type="button"
              onClick={clearComparison}
              className={`flex items-center gap-2 rounded-xl border px-5 py-3 font-semibold transition ${
                isDark
                  ? "border-[#292929] hover:bg-[#292929]"
                  : "border-[#DCE5EA] hover:bg-[#F5F8FA]"
              }`}
            >
              <X size={18} />
              Clear
            </button>

          </div>
        </form>
      </div>

      {/* Comparison Results */}
      {developer1 && developer2 && (
        <div className="space-y-6">

          {/* Developer Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {[developer1, developer2].map((developer, index) => (
              <div
                key={developer.id}
                className={`rounded-3xl border p-6 text-center ${cardStyle}`}
              >
                <img
                  src={developer.avatar_url}
                  alt={developer.login}
                  className="mx-auto h-24 w-24 rounded-3xl border-4 border-[#007BA7] object-cover"
                />

                <h2 className="mt-4 text-xl font-bold">
                  {developer.name || developer.login}
                </h2>

                <p className="mt-1 text-sm text-[#007BA7]">
                  @{developer.login}
                </p>

                <p className={`mt-3 text-sm ${mutedText}`}>
                  {developer.bio || "No bio available."}
                </p>

                <a
                  href={developer.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#007BA7] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00658A]"
                >
                  View GitHub Profile
                  <ExternalLink size={15} />
                </a>

                <p className={`mt-4 text-xs ${mutedText}`}>
                  Developer {index + 1}
                </p>
              </div>
            ))}

          </div>

          {/* Statistics Comparison */}
          <div className={`overflow-hidden rounded-3xl border ${cardStyle}`}>

            <div className={`border-b p-6 ${
              isDark ? "border-[#292929]" : "border-[#DCE5EA]"
            }`}>
              <h2 className="text-xl font-bold">
                Statistics Comparison
              </h2>

              <p className={`mt-1 text-sm ${mutedText}`}>
                Compare the public statistics of both developers.
              </p>
            </div>

            <div className="space-y-7 p-6">

              {metrics.map((metric) => {
                const first = developer1[metric.key] || 0;
                const second = developer2[metric.key] || 0;

                const winner = getWinner(first, second);
                const total = first + second;

                const firstPercentage = total > 0
                  ? (first / total) * 100
                  : 50;

                const secondPercentage = total > 0
                  ? (second / total) * 100
                  : 50;

                const Icon = metric.icon;

                return (
                  <div key={metric.key}>

                    {/* Metric Header */}
                    <div className="mb-4 flex items-center justify-center gap-2">
                      <div className="rounded-lg bg-[#007BA7]/10 p-2 text-[#007BA7]">
                        <Icon size={18} />
                      </div>

                      <h3 className="font-semibold">
                        {metric.title}
                      </h3>
                    </div>

                    {/* Developer Values */}
                    <div className="mb-3 grid grid-cols-2 gap-4">

                      <div>
                        <p className={`text-xs ${mutedText}`}>
                          {developer1.login}
                        </p>

                        <p className={`mt-1 text-2xl font-bold ${
                          winner === 1 ? "text-[#007BA7]" : ""
                        }`}>
                          {first.toLocaleString("en-IN")}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className={`text-xs ${mutedText}`}>
                          {developer2.login}
                        </p>

                        <p className={`mt-1 text-2xl font-bold ${
                          winner === 2 ? "text-[#FF2D95]" : ""
                        }`}>
                          {second.toLocaleString("en-IN")}
                        </p>
                      </div>

                    </div>

                    {/* Comparison Bar */}
                    <div className={`flex h-3 w-full overflow-hidden rounded-full ${
                      isDark ? "bg-[#292929]" : "bg-[#DCE5EA]"
                    }`}>
                      <div
                        className="rounded-l-full bg-[#007BA7] transition-all duration-700"
                        style={{ width: `${firstPercentage}%` }}
                      />

                      <div
                        className="rounded-r-full bg-[#FF2D95] transition-all duration-700"
                        style={{ width: `${secondPercentage}%` }}
                      />
                    </div>

                    {/* Winner Label */}
                    <div className="mt-2 flex justify-between gap-2 text-xs">

                      <span className="font-medium text-[#007BA7]">
                        {firstPercentage.toFixed(1)}%
                      </span>

                      <span className={`text-center font-semibold ${
                        winner === 0
                          ? mutedText
                          : winner === 1
                            ? "text-[#007BA7]"
                            : "text-[#FF2D95]"
                      }`}>
                        {winner === 0
                          ? "Equal"
                          : winner === 1
                            ? `${developer1.login} leads`
                            : `${developer2.login} leads`}
                      </span>

                      <span className="font-medium text-[#FF2D95]">
                        {secondPercentage.toFixed(1)}%
                      </span>

                    </div>

                  </div>
                );
              })}

            </div>

            {/* Legend */}
            <div className={`flex flex-wrap justify-center gap-6 border-t p-5 ${
              isDark ? "border-[#292929]" : "border-[#DCE5EA]"
            }`}>
              <span className="flex items-center gap-2 text-sm">
                <span className="h-3 w-3 rounded-full bg-[#007BA7]" />
                {developer1.login}
              </span>

              <span className="flex items-center gap-2 text-sm">
                <span className="h-3 w-3 rounded-full bg-[#FF2D95]" />
                {developer2.login}
              </span>
            </div>

          </div>

          {/* Overall Winner */}
          <div className={`rounded-3xl border p-7 text-center ${cardStyle}`}>

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF2D95]/10 text-[#FF2D95]">
              <Trophy size={34} />
            </div>

            <h2 className="mt-4 text-2xl font-bold">
              {overallWinner
                ? `@${overallWinner.login} Leads!`
                : "It's a Tie!"}
            </h2>

            <p className={`mt-2 ${mutedText}`}>
              {overallWinner
                ? `Leading in ${Math.max(developer1Wins, developer2Wins)} out of ${metrics.length} comparison categories.`
                : "Both developers have the same number of category wins."}
            </p>

            <div className="mt-5 flex justify-center gap-8">

              <div>
                <p className="text-2xl font-bold text-[#007BA7]">
                  {developer1Wins}
                </p>

                <p className={`text-sm ${mutedText}`}>
                  {developer1.login}
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold text-[#FF2D95]">
                  {developer2Wins}
                </p>

                <p className={`text-sm ${mutedText}`}>
                  {developer2.login}
                </p>
              </div>

            </div>
          </div>

          {/* Comparison Summary */}
          <div className={`rounded-3xl border p-6 ${cardStyle}`}>

            <h2 className="text-xl font-bold">
              Comparison Summary
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">

              {[developer1, developer2].map((developer, index) => {
                const wins = index === 0
                  ? developer1Wins
                  : developer2Wins;

                return (
                  <div
                    key={developer.id}
                    className={`rounded-2xl p-5 ${
                      isDark ? "bg-[#0A0A0A]" : "bg-[#F5F8FA]"
                    }`}
                  >
                    <p className="font-bold">
                      @{developer.login}
                    </p>

                    <p className={`mt-2 text-2xl font-bold ${
                      index === 0 ? "text-[#007BA7]" : "text-[#FF2D95]"
                    }`}>
                      {wins} / {metrics.length}
                    </p>

                    <p className={`text-sm ${mutedText}`}>
                      Statistics leading
                    </p>
                  </div>
                );
              })}

            </div>

            <p className={`mt-5 text-xs ${mutedText}`}>
              Comparison is based on public GitHub account statistics.
              A higher number does not necessarily mean a developer is more skilled.
            </p>

          </div>

        </div>
      )}

      {/* Initial State */}
      {!developer1 && !developer2 && !loading && (
        <div className={`rounded-3xl border p-12 text-center ${cardStyle}`}>

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#007BA7]/10 text-[#007BA7]">
            <GitCompareArrows size={38} />
          </div>

          <h2 className="mt-5 text-2xl font-bold">
            Ready to Compare?
          </h2>

          <p className={`mx-auto mt-3 max-w-md ${mutedText}`}>
            Enter two GitHub usernames above to compare their followers,
            repositories, following and public gists.
          </p>

        </div>
      )}

    </div>
  );
}

export default Compare;