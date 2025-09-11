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
    return <div className="w-8 h-8 bg-gray-200 rounded-lg animate-pulse" />;
  }

  return (
    <>
      {isDark ? (
        <IconButton variant="sun" onClick={() => setTheme("light")} />
      ) : (
        <IconButton variant="moon" onClick={() => setTheme("dark")} />
      )}
    </>
  );
}
