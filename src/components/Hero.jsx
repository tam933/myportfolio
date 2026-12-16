
import { Mail } from "lucide-react";
import { Github, Linkedin } from "./SocialIcons";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-4 sm:px-6 lg:px-8 pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">

        {/* Left Content */}
        <div className="text-center md:text-left">
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm sm:text-base tracking-wide uppercase mb-3">
            Welcome to my portfolio
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-gray-900 dark:text-white">
            I am Tamanna
            <span className="block text-blue-600 dark:text-blue-400 mt-1">
              Web Developer
            </span>
          </h1>

          <p className="text-gray-600 dark:text-neutral-400 text-base sm:text-lg mt-5 sm:mt-6 leading-relaxed max-w-xl mx-auto md:mx-0">
            I create modern, responsive and user-friendly websites
            with beautiful designs and powerful functionality.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 mt-7 sm:mt-8">
            <a href="#projects" className="primary-btn">
              View My Work
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-start gap-6 mt-8 sm:mt-10 text-gray-600 dark:text-neutral-400">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-gray-900 dark:hover:text-white transition"
            >
              <Github size={26} />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-gray-900 dark:hover:text-white transition"
            >
              <Linkedin size={26} />
            </a>

            <a
              href="mailto:tamannaroherian@gmail.com"
              aria-label="Email"
              className="hover:text-gray-900 dark:hover:text-white transition"
            >
              <Mail size={26} />
            </a>
          </div>
        </div>

        {/* Right Profile Image */}
        <div className="flex justify-center order-first md:order-last">
          <div className="w-52 h-52 sm:w-68 sm:h-68 md:w-72 md:h-72 lg:w-88 lg:h-88 xl:w-96 xl:h-96 rounded-full p-1.5 border-2 border-blue-500/20 dark:border-blue-400/20 bg-gray-100 dark:bg-neutral-900 shadow-lg">
            <img
              src="/profile.jpg"
              alt="Tamanna - Web Developer"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
