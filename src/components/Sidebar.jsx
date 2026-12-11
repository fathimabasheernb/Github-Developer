import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Search,
  UserRound,
  GitCompareArrows,
  Heart,
  Settings,
  X,
  BookOpen,
  LogOut,
  Code2,
} from "lucide-react";

import { AppSettingsContext } from "../context/AppSettingsContext";
import { AdminAuthContext } from "../context/AdminAuthContext";

const menuItems = [
  {
    title: "MAIN MENU",
    items: [
      { name: "Dashboard", path: "/", icon: LayoutDashboard },
      { name: "Developer Search", path: "/search", icon: Search },
      { name: "Favorites", path: "/favorites", icon: Heart },
    ],
  },
  {
    title: "DEVELOPER TOOLS",
    items: [
      { name: "Developer Profile", path: "/search", icon: UserRound },
      { name: "Repository Explorer", path: "/repositories", icon: BookOpen },
      { name: "Compare Developers", path: "/compare", icon: GitCompareArrows },
    ],
  },
];

function Sidebar({ isOpen, setIsOpen }) {
  const navigate = useNavigate();

  const { theme } = useContext(AppSettingsContext);
  const { logoutAdmin } = useContext(AdminAuthContext);

  const isDark = theme === "dark";

  const sidebarStyle = isDark
    ? "bg-[#0A0A0A] text-white border-r border-[#292929]"
    : "bg-white text-[#0A0A0A] border-r border-[#DCE5EA]";

  const activeStyle =
    "bg-[#007BA7] text-white shadow-lg shadow-[#007BA7]/20";

  const inactiveStyle = isDark
    ? "text-gray-300 hover:bg-[#007BA7]/15 hover:text-[#FF2D95]"
    : "text-gray-600 hover:bg-[#007BA7]/10 hover:text-[#007BA7]";

  const headingStyle = isDark ? "text-[#FF2D95]" : "text-[#007BA7]";

  const handleLogout = () => {
    logoutAdmin();
    setIsOpen(false);
    navigate("/admin/login", { replace: true });
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col shadow-xl transition-all duration-300 lg:translate-x-0 ${sidebarStyle} ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo and Branding */}
        <div
          className={`flex h-20 shrink-0 items-center justify-between border-b px-5 ${
            isDark ? "border-[#292929]" : "border-[#DCE5EA]"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#007BA7] shadow-lg shadow-[#007BA7]/30">
              <Code2 size={27} className="text-white" />
            </div>

            <div>
              <h1 className="text-lg font-extrabold tracking-tight">
                Dev<span className="text-[#007BA7]">Explorer</span>
              </h1>

              <p
                className={`text-[10px] font-semibold uppercase tracking-[2px] ${
                  isDark ? "text-gray-500" : "text-gray-400"
                }`}
              >
                Developer Platform
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-2 transition hover:bg-gray-500/10 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-8 overflow-y-auto px-4 py-7">
          {menuItems.map((group) => (
            <div key={group.title}>
              <p
                className={`mb-4 px-3 text-xs font-semibold tracking-widest ${headingStyle}`}
              >
                {group.title}
              </p>

              <div className="space-y-2">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.name}
                      to={item.path}
                      end={item.path === "/"}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                          isActive ? activeStyle : inactiveStyle
                        }`
                      }
                    >
                      <Icon size={19} />
                      {item.name}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Preferences */}
          <div>
            <p
              className={`mb-4 px-3 text-xs font-semibold tracking-widest ${headingStyle}`}
            >
              PREFERENCES
            </p>

            <NavLink
              to="/settings"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive ? activeStyle : inactiveStyle
                }`
              }
            >
              <Settings size={19} />
              Settings
            </NavLink>
          </div>
        </nav>

        {/* Bottom Logout Section */}
        <div
          className={`shrink-0 border-t p-5 ${
            isDark ? "border-[#292929]" : "border-[#DCE5EA]"
          }`}
        >
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-500 hover:text-white"
          >
            <LogOut size={19} />
            Logout
          </button>

          <p
            className={`mt-4 text-center text-xs ${
              isDark ? "text-gray-600" : "text-gray-400"
            }`}
          >
            © 2026 DevExplorer
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;