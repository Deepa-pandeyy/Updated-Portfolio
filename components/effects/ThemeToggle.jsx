"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const isDark = resolvedTheme ? resolvedTheme === "dark" : theme === "dark";

  if (!theme) return null;

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle Theme"
      className="
      relative
      flex
      h-11
      w-11
      items-center
      justify-center
      overflow-hidden
      rounded-full
      glass
      border
      border-yellow-500/20
      transition-all
      duration-300
      hover:scale-110
      hover:border-yellow-500
      hover:shadow-[0_0_20px_rgba(234,179,8,.35)]
      "
    >
      <div
        className="
        absolute
        inset-0
        rounded-full
        bg-yellow-500/10
        opacity-0
        transition-opacity
        duration-300
        hover:opacity-100
        "
      />

      {isDark ? (
        <Sun
          size={20}
          className="
          relative
          text-yellow-500
          transition-transform
          duration-500
          hover:rotate-180
          "
        />
      ) : (
        <Moon
          size={20}
          className="
          relative
          text-yellow-500
          transition-transform
          duration-500
          hover:-rotate-180
          "
        />
      )}
    </button>
  );
}
