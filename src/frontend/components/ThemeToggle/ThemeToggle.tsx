"use client";
import { IconButton } from "@/stories/components/iconButton/IconButton";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const isDark = theme === "dark";

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="w-9 h-9 bg-gray-100 rounded-lg animate-pulse" />;
  }

  return (
    <>
      {isDark ? (
        <IconButton
          variant="sun"
          onClick={() => setTheme("light")}
          ariaLabel="Switch to light mode"
        />
      ) : (
        <IconButton
          variant="moon"
          onClick={() => setTheme("dark")}
          ariaLabel="Switch to dark mode"
        />
      )}
    </>
  );
}
