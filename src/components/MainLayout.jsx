import { useState, useContext } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";

import { AppSettingsContext } from "../context/AppSettingsContext";

function MainLayout() {
  const [isOpen, setIsOpen] = useState(false);

  const { theme } = useContext(AppSettingsContext);
  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark
          ? "bg-[#0A0A0A] text-white"
          : "bg-[#F5F8FA] text-[#0A0A0A]"
      }`}
    >
      <Sidebar
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      <div className="min-h-screen transition-all duration-300 lg:ml-64">
        <Header setIsOpen={setIsOpen} />

        <main
          className={`min-h-[calc(100vh-80px)] p-5 transition-colors duration-300 md:p-8 ${
            isDark
              ? "bg-[#0A0A0A]"
              : "bg-[#F5F8FA]"
          }`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;