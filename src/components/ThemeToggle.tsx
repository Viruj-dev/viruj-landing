"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const update = () => setDark(document.documentElement.dataset.theme === "dark");
    update();
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const followSystem = () => {
      try {
        if (!localStorage.getItem("viruj-theme")) {
          document.documentElement.dataset.theme = preference.matches ? "dark" : "light";
        }
      } catch { /* Keep the current theme when storage is unavailable. */ }
    };
    preference.addEventListener("change", followSystem);
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      preference.removeEventListener("change", followSystem);
      observer.disconnect();
    };
  }, []);

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("viruj-theme", next); } catch { /* Theme still works for this page. */ }
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Switch to light mode" : "Switch to dark mode"}>
      {dark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
    </button>
  );
}
