import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

export function ThemeToggle({ className = "" }) {
  const { isDark, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      className={`p-2 rounded-full border border-white/20 hover:bg-white/10 transition focus-ring ${className}`}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={`${isDark ? "Light" : "Dark"} mode`}
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}
