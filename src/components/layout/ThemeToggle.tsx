"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const dark = mounted ? resolvedTheme !== "light" : false;

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-line text-muted transition-colors duration-300 hover:border-copper hover:text-copper"
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
    >
      <span
        className="absolute inset-0 flex items-center justify-center transition-transform duration-500"
        style={{ transform: dark ? "translateY(0) rotate(0deg)" : "translateY(-120%) rotate(-40deg)" }}
      >
        <Icon name="moon" size={17} />
      </span>
      <span
        className="absolute inset-0 flex items-center justify-center transition-transform duration-500"
        style={{ transform: dark ? "translateY(120%) rotate(40deg)" : "translateY(0) rotate(0deg)" }}
      >
        <Icon name="sun" size={17} />
      </span>
    </button>
  );
}
