// components/ThemeToggle.tsx (Simple Version)
import { useEffect, useState } from "react";
import { Moon, Sun, Monitor } from "lucide-react";

type Theme = "light" | "dark" | "system";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("system");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setTheme(systemPrefersDark ? "dark" : "light");
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;
    
    if (theme === "system") {
      const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      systemPrefersDark ? root.classList.add("dark") : root.classList.remove("dark");
      localStorage.removeItem("theme");
    } else {
      theme === "dark" ? root.classList.add("dark") : root.classList.remove("dark");
      localStorage.setItem("theme", theme);
    }
  }, [theme, mounted]);

  const cycleTheme = () => {
    setTheme(current => {
      if (current === "light") return "dark";
      if (current === "dark") return "system";
      return "light";
    });
  };

  const getIcon = () => {
    if (theme === "light") return <Sun className="h-4 w-4" />;
    if (theme === "dark") return <Moon className="h-4 w-4" />;
    return <Monitor className="h-4 w-4" />;
  };

  if (!mounted) {
    return (
      <button
        className="h-9 w-9 rounded-lg border border-border bg-secondary flex items-center justify-center"
        disabled
      >
        <div className="h-4 w-4 bg-gray-300 dark:bg-gray-600 rounded" />
      </button>
    );
  }

  return (
    <button
      onClick={cycleTheme}
      className="h-9 w-9 rounded-lg border border-border bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
      aria-label={`Current theme: ${theme}. Click to change`}
    >
      {getIcon()}
    </button>
  );
}