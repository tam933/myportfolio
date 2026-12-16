import { Sun, Moon, Menu, X } from "lucide-react";
import { useState } from "react";
import { Github } from "./SocialIcons";

export default function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    "Home",
    "About",
    "Skills",
    "Experience",
    "Projects",
    "Contact",
  ];

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/85 dark:bg-neutral-950/85 border-b border-gray-200 dark:border-neutral-800 transition-colors duration-300">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 flex justify-between items-center">

        <a href="#home" className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white shrink-0">
          Portfolio<span className="text-blue-600 dark:text-blue-400"></span>
        </a>

        <div className="hidden md:flex items-center gap-5 lg:gap-7 text-sm lg:text-base text-gray-600 dark:text-neutral-300">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="hover:text-gray-900 dark:hover:text-white transition"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5 sm:gap-4">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full bg-gray-100 dark:bg-neutral-800 text-gray-800 dark:text-neutral-200 hover:bg-gray-200 dark:hover:bg-neutral-700 transition"
          >
            <Github size={20} />
          </a>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-gray-100 dark:bg-neutral-800 text-gray-800 dark:text-neutral-200 hover:bg-gray-200 dark:hover:bg-neutral-700 transition cursor-pointer"
            aria-label="Toggle theme"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-gray-800 dark:text-neutral-200 hover:bg-gray-100 dark:hover:bg-neutral-800 transition cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col px-4 sm:px-6 py-4 gap-3 bg-white dark:bg-neutral-950 border-t border-gray-200 dark:border-neutral-800 text-gray-700 dark:text-neutral-300">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-neutral-900 hover:text-gray-900 dark:hover:text-white transition"
            >
              {link}
            </a>
          ))}
        </div>
      )}

    </nav>
  );
}