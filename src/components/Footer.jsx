
import { ArrowUp } from "lucide-react";
import { Github, Linkedin, Instagram } from "./SocialIcons";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-neutral-950 text-gray-900 dark:text-white py-8 px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-neutral-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">

          {/* Logo */}
          <div>
            <h2 className="text-2xl font-bold">
              Tamanna<span className="text-blue-600 dark:text-blue-400">.</span>
            </h2>
            <p className="text-gray-500 dark:text-neutral-400 text-sm mt-2">
              Building ideas into reality.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-5">
            <a href="https://github.com/"
              target="_blank" rel="noreferrer"
              aria-label="GitHub"
              className="text-gray-600 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-white transition">
              <Github size={23} />
            </a>

            <a href="https://linkedin.com/"
              target="_blank" rel="noreferrer"
              aria-label="LinkedIn"
              className="text-gray-600 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-white transition">
              <Linkedin size={23} />
            </a>

            <a href="https://instagram.com/"
              target="_blank" rel="noreferrer"
              aria-label="Instagram"
              className="text-gray-600 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-white transition">
              <Instagram size={23} />
            </a>
          </div>

          {/* Back to Top */}
          <a
            href="#home"
            className="secondary-btn flex items-center gap-2 text-sm px-4 py-2"
          >
            Back to Top <ArrowUp size={18} />
          </a>

        </div>

        <div className="border-t border-gray-200 dark:border-neutral-800 mt-8 pt-6 text-center">
          <p className="text-gray-500 dark:text-neutral-400 text-sm">
            © {new Date().getFullYear()} Tamanna. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
