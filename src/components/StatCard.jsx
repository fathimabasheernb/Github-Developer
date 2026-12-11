import { useContext } from "react";
import { AppSettingsContext } from "../context/AppSettingsContext";

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  const { theme } = useContext(AppSettingsContext);
  const isDark = theme === "dark";

  return (
    <div
      className={`rounded-2xl border p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
        isDark
          ? "border-[#292929] bg-[#151515] text-white"
          : "border-[#DCE5EA] bg-white text-[#0A0A0A]"
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p
            className={`text-sm font-medium ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            {title}
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            {value}
          </h2>

          <p
            className={`mt-2 text-xs ${
              isDark ? "text-gray-500" : "text-gray-500"
            }`}
          >
            {subtitle}
          </p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            color || "bg-[#007BA7]/10 text-[#007BA7]"
          }`}
        >
          {Icon && <Icon size={23} />}
        </div>
      </div>
    </div>
  );
}

export default StatCard;