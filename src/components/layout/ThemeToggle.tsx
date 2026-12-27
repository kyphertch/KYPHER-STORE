"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("kypher-theme", next);
    } catch {}
  }

  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark mode" className="ml-auto p-2 sm:order-last sm:ml-3">
      <Moon aria-hidden className="size-5 in-data-[theme=dark]:hidden" />
      <Sun aria-hidden className="hidden size-5 in-data-[theme=dark]:block" />
    </button>
  );
}
