import {
  Star,
  GitFork,
  ExternalLink,
  BookOpen,
  Code2,
  CalendarDays,
} from "lucide-react";

function RepositoryCard({ repo, isDark }) {
  const cardStyle = isDark
    ? "bg-[#151515] border-[#292929] text-white"
    : "bg-white border-[#DCE5EA] text-[#0A0A0A]";

  const mutedText = isDark
    ? "text-gray-400"
    : "text-gray-500";

  const formatDate = (date) => {
    if (!date) return "Unknown";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div
      className={`group rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${cardStyle}`}
    >
      {/* Repository Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 break-all text-lg font-bold text-[#007BA7] hover:text-[#FF2D95] hover:underline"
          >
            <BookOpen size={19} className="shrink-0" />
            {repo.name}
          </a>

          <p className={`mt-3 text-sm leading-relaxed ${mutedText}`}>
            {repo.description ||
              "No description available for this repository."}
          </p>
        </div>

        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className={`shrink-0 rounded-xl p-2 transition ${
            isDark
              ? "bg-[#292929] text-[#FF2D95] hover:bg-[#383838]"
              : "bg-[#F5F8FA] text-[#007BA7] hover:bg-[#007BA7]/10"
          }`}
          aria-label={`Open ${repo.name} on GitHub`}
        >
          <ExternalLink size={18} />
        </a>
      </div>

      {/* Repository Details */}
      <div
        className={`mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t pt-4 text-sm ${
          isDark ? "border-[#292929]" : "border-[#DCE5EA]"
        }`}
      >
        {repo.language && (
          <span className="flex items-center gap-2 font-medium">
            <Code2 size={16} className="text-[#007BA7]" />
            {repo.language}
          </span>
        )}

        <span className="flex items-center gap-1.5">
          <Star size={16} className="text-[#FF2D95]" />
          {(repo.stargazers_count ?? 0).toLocaleString("en-IN")}
        </span>

        <span className="flex items-center gap-1.5">
          <GitFork size={16} className="text-[#007BA7]" />
          {(repo.forks_count ?? 0).toLocaleString("en-IN")}
        </span>

        <span className={`flex items-center gap-1.5 ${mutedText}`}>
          <CalendarDays size={16} />
          {formatDate(repo.updated_at)}
        </span>
      </div>

      {/* Fork Badge */}
      {repo.fork && (
        <span className="mt-4 inline-block rounded-full bg-[#FF2D95]/10 px-3 py-1 text-xs font-semibold text-[#FF2D95]">
          Forked Repository
        </span>
      )}
    </div>
  );
}

export default RepositoryCard;