import { useContext } from "react";

import {
  Settings as SettingsIcon,
  Moon,
  Sun,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  UserRound,
  Eye,
  Palette,
} from "lucide-react";

import { AppSettingsContext } from "../context/AppSettingsContext";

export default function Settings() {
  const {
    theme,
    toggleTheme,
    viewMode,
    toggleViewMode,
    recentSearches,
    recentViewed,
    resetSettings,
  } = useContext(AppSettingsContext);

  const isDark = theme === "dark";

  const cardStyle = isDark
    ? "bg-[#151515] border-[#292929] text-white"
    : "bg-white border-[#DCE5EA] text-[#0A0A0A]";

  const mutedStyle = isDark
    ? "text-gray-400"
    : "text-gray-500";

  const inactiveButton = isDark
    ? "bg-[#292929] text-gray-300 hover:bg-[#353535]"
    : "bg-[#F5F8FA] text-gray-600 hover:bg-[#EAF0F3]";

  return (
    <div
      className={`min-h-screen p-5 md:p-8 ${
        isDark ? "text-white" : "text-[#0A0A0A]"
      }`}
    >

      {/* Header */}

      <div className="mb-8">
        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-[#007BA7] p-3 text-white">
            <SettingsIcon size={25} />
          </div>

          <div>
            <h1 className="text-3xl font-bold">
              Settings
            </h1>

            <p className={`mt-1 text-sm ${mutedStyle}`}>
              Customize your DevExplorer experience.
            </p>
          </div>

        </div>
      </div>

      {/* Appearance */}

      <section className={`mb-6 rounded-2xl border p-6 ${cardStyle}`}>

        <div className="mb-6 flex items-center gap-3">

          <Palette className="text-[#007BA7]" />

          <div>
            <h2 className="text-lg font-bold">
              Appearance
            </h2>

            <p className={`text-sm ${mutedStyle}`}>
              Customize the look of your application.
            </p>
          </div>

        </div>

        {/* Theme */}

        <div className={`flex flex-col justify-between gap-4 border-b py-5 sm:flex-row sm:items-center ${
          isDark ? "border-[#292929]" : "border-[#DCE5EA]"
        }`}>

          <div className="flex items-center gap-3">

            {isDark ? (
              <Moon className="text-[#FF2D95]" />
            ) : (
              <Sun className="text-[#007BA7]" />
            )}

            <div>
              <h3 className="font-semibold">
                Dark Mode
              </h3>

              <p className={`text-sm ${mutedStyle}`}>
                Switch between light and dark themes.
              </p>
            </div>

          </div>

          <button
            onClick={toggleTheme}
            className={`relative h-7 w-14 rounded-full transition ${
              isDark ? "bg-[#007BA7]" : "bg-gray-300"
            }`}
            aria-label="Toggle dark mode"
            aria-pressed={isDark}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                isDark ? "left-8" : "left-1"
              }`}
            />
          </button>

        </div>

        {/* View Mode */}

        <div className="flex flex-col justify-between gap-4 pt-5 sm:flex-row sm:items-center">

          <div>
            <h3 className="font-semibold">
              Default View
            </h3>

            <p className={`text-sm ${mutedStyle}`}>
              Choose how developer results are displayed.
            </p>
          </div>

          <div className="flex gap-2">

            <button
              onClick={() => {
                if (viewMode !== "grid") toggleViewMode();
              }}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
                viewMode === "grid"
                  ? "bg-[#007BA7] text-white"
                  : inactiveButton
              }`}
            >
              <LayoutGrid size={17} />
              Grid
            </button>

            <button
              onClick={() => {
                if (viewMode !== "list") toggleViewMode();
              }}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
                viewMode === "list"
                  ? "bg-[#007BA7] text-white"
                  : inactiveButton
              }`}
            >
              <List size={17} />
              List
            </button>

          </div>

        </div>

      </section>

      {/* Activity */}

      <section className={`mb-6 rounded-2xl border p-6 ${cardStyle}`}>

        <div className="mb-5 flex items-center gap-3">

          <Eye className="text-[#007BA7]" />

          <div>
            <h2 className="text-lg font-bold">
              Activity Information
            </h2>

            <p className={`text-sm ${mutedStyle}`}>
              Your recent activity in DevExplorer.
            </p>
          </div>

        </div>

        <div className="grid gap-4 sm:grid-cols-2">

          <div className="rounded-xl border border-[#007BA7]/20 bg-[#007BA7]/10 p-5">

            <Search className="mb-3 text-[#007BA7]" />

            <p className="text-3xl font-bold">
              {recentSearches.length}
            </p>

            <p className={`text-sm ${mutedStyle}`}>
              Recent Searches
            </p>

          </div>

          <div className="rounded-xl border border-[#FF2D95]/20 bg-[#FF2D95]/10 p-5">

            <UserRound className="mb-3 text-[#FF2D95]" />

            <p className="text-3xl font-bold">
              {recentViewed.length}
            </p>

            <p className={`text-sm ${mutedStyle}`}>
              Recently Viewed Developers
            </p>

          </div>

        </div>

      </section>

      {/* Reset Settings */}

      <section className={`rounded-2xl border p-6 ${cardStyle}`}>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <h2 className="font-bold">
              Reset Preferences
            </h2>

            <p className={`mt-1 text-sm ${mutedStyle}`}>
              Restore default theme and display preferences.
            </p>
          </div>

          <button
            onClick={() => {
              if (
                window.confirm(
                  "Are you sure you want to reset your settings?"
                )
              ) {
                resetSettings();
              }
            }}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#FF2D95] px-5 py-3 font-semibold text-white transition hover:bg-[#E91E83]"
          >
            <RotateCcw size={17} />
            Reset Settings
          </button>

        </div>

      </section>

    </div>
  );
}