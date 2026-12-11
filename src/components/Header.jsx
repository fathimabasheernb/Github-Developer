import { useState, useContext, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  UserCircle,
  LogIn,
  LogOut,
  ChevronDown,
  ShieldCheck,
  UserRound,
  Pencil,
} from "lucide-react";

import { AppSettingsContext } from "../context/AppSettingsContext";
import { AdminAuthContext } from "../context/AdminAuthContext";

function Header({ setIsOpen }) {
  const navigate = useNavigate();

  const { theme, toggleTheme } = useContext(AppSettingsContext);

  const {
    admin,
    isAuthenticated,
    logoutAdmin,
  } = useContext(AdminAuthContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  const isDark = theme === "dark";

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  // Close dropdown using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchTerm.trim()) return;

    navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    setSearchTerm("");
  };

  // Logout
  const handleLogout = () => {
    logoutAdmin();
    setIsDropdownOpen(false);
    navigate("/admin/login", { replace: true });
  };

  // Open admin profile
  const handleProfile = () => {
    setIsDropdownOpen(false);
    navigate("/admin/profile");
  };

  const adminInitial =
    admin?.name?.charAt(0)?.toUpperCase() || "A";

  return (
    <header
      className={`sticky top-0 z-30 flex h-20 items-center justify-between border-b px-5 md:px-8 transition-colors duration-300 ${
        isDark
          ? "border-[#292929] bg-[#151515] text-white"
          : "border-[#DCE5EA] bg-white text-[#0A0A0A]"
      }`}
    >

      {/* Left Section */}
      <div className="flex items-center gap-4">

        <button
          onClick={() => setIsOpen(true)}
          className={`rounded-lg p-2 transition lg:hidden ${
            isDark
              ? "text-gray-300 hover:bg-[#292929]"
              : "text-[#007BA7] hover:bg-[#007BA7]/10"
          }`}
          aria-label="Open sidebar"
        >
          <Menu size={22} />
        </button>

        <div className="hidden sm:block">
          <h2 className="text-lg font-bold">
            Developer Workspace
          </h2>

          <p className={`text-xs ${
            isDark ? "text-gray-400" : "text-gray-500"
          }`}>
            Explore and analyze GitHub developers
          </p>
        </div>
      </div>

      {/* Search */}
      <form
        onSubmit={handleSearch}
        className={`mx-4 hidden max-w-md flex-1 items-center gap-3 rounded-xl border px-4 py-2.5 transition-colors md:flex ${
          isDark
            ? "border-[#292929] bg-[#0A0A0A]"
            : "border-[#DCE5EA] bg-[#F5F8FA]"
        }`}
      >
        <Search
          size={18}
          className="text-[#007BA7]"
        />

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search GitHub developers..."
          className={`w-full bg-transparent text-sm outline-none ${
            isDark
              ? "text-white placeholder:text-gray-500"
              : "text-[#0A0A0A] placeholder:text-gray-400"
          }`}
        />

        <button
          type="submit"
          className="rounded-md bg-[#007BA7] px-3 py-1 text-xs font-semibold text-white transition hover:bg-[#00658A]"
        >
          Search
        </button>
      </form>

      {/* Right Section */}
      <div className="flex items-center gap-3 md:gap-5">

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          title="Toggle theme"
          aria-label="Toggle theme"
          className={`rounded-xl p-2.5 transition ${
            isDark
              ? "bg-[#292929] text-[#FF2D95] hover:bg-[#383838]"
              : "bg-[#007BA7]/10 text-[#007BA7] hover:bg-[#007BA7]/20"
          }`}
        >
          {isDark ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        {/* Notifications */}
        <button
          className={`relative rounded-xl p-2.5 transition ${
            isDark
              ? "text-gray-400 hover:bg-[#292929]"
              : "text-gray-500 hover:bg-[#007BA7]/10"
          }`}
          title="Notifications"
          aria-label="Notifications"
        >
          <Bell size={20} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#FF2D95]" />
        </button>

        {/* Admin Profile */}
        {isAuthenticated && admin ? (

          <div className="relative" ref={dropdownRef}>

            {/* Profile Button */}
            <button
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2 transition ${
                isDark
                  ? "border-[#292929] hover:bg-[#292929]"
                  : "border-[#DCE5EA] hover:bg-[#F5F8FA]"
              }`}
              aria-expanded={isDropdownOpen}
              aria-haspopup="true"
            >

              {admin.image ? (
                <img
                  src={admin.image}
                  alt="Admin profile"
                  className="h-9 w-9 rounded-full border-2 border-[#007BA7] object-cover"
                />
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#007BA7]/10 font-bold text-[#007BA7]">
                  {adminInitial}
                </div>
              )}

              <div className="hidden text-left sm:block">
                <p className={`max-w-[110px] truncate text-sm font-semibold ${
                  isDark ? "text-white" : "text-[#0A0A0A]"
                }`}>
                  {admin.name}
                </p>

                <p className="text-xs text-[#007BA7]">
                  Administrator
                </p>
              </div>

              <ChevronDown
                size={16}
                className={`hidden transition-transform sm:block ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />

            </button>

            {/* Dropdown */}
            {isDropdownOpen && (
              <div
                className={`absolute right-0 top-full mt-3 w-64 overflow-hidden rounded-2xl border shadow-xl ${
                  isDark
                    ? "border-[#292929] bg-[#151515]"
                    : "border-[#DCE5EA] bg-white"
                }`}
              >

                {/* Account Information */}
                <div className="border-b border-[#007BA7]/20 bg-[#007BA7]/5 p-4">

                  <div className="flex items-center gap-3">

                    {admin.image ? (
                      <img
                        src={admin.image}
                        alt="Admin"
                        className="h-11 w-11 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#007BA7]/10 font-bold text-[#007BA7]">
                        {adminInitial}
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className={`truncate text-sm font-bold ${
                        isDark ? "text-white" : "text-[#0A0A0A]"
                      }`}>
                        {admin.name}
                      </p>

                      <p className="truncate text-xs text-gray-500">
                        {admin.email}
                      </p>
                    </div>

                  </div>
                </div>

                {/* Dropdown Actions */}
                <div className="space-y-1 p-2">

                  <button
                    onClick={handleProfile}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      isDark
                        ? "text-gray-300 hover:bg-[#292929] hover:text-white"
                        : "text-gray-700 hover:bg-[#007BA7]/10 hover:text-[#007BA7]"
                    }`}
                  >
                    <UserRound size={17} />
                    My Profile
                  </button>

                  <button
                    onClick={handleProfile}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      isDark
                        ? "text-gray-300 hover:bg-[#292929] hover:text-white"
                        : "text-gray-700 hover:bg-[#007BA7]/10 hover:text-[#007BA7]"
                    }`}
                  >
                    <Pencil size={17} />
                    Edit Profile
                  </button>

                  <div className={`my-1 border-t ${
                    isDark ? "border-[#292929]" : "border-[#DCE5EA]"
                  }`} />

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-500/10"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>

                </div>
              </div>
            )}

          </div>

        ) : (

          /* Admin Login */
          <Link
            to="/admin/login"
            className="flex items-center gap-2 rounded-xl bg-[#007BA7] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00658A]"
          >
            <LogIn size={18} />
            <span>Admin Login</span>
          </Link>

        )}

      </div>
    </header>
  );
}

export default Header;