import { ExternalLink } from "lucide-react";
import { Github } from "./SocialIcons";

export default function Projects() {

  const projects = [
    {
      title: "Portfolio Website",
      description: "A modern responsive portfolio website built using React.",
      tech: ["React", "Tailwind CSS"],
      image: "/images/project-portfolio.jpg",
      github: "https://github.com/",
      demo: "#home"
    },
    {
      title: "E-Commerce Website",
      description: "An online shopping platform with a modern user interface.",
      tech: ["React", "JavaScript"],
      image: "/images/project-ecommerce.jpg",
      github: "https://github.com/",
      demo: "#"
    },
    {
      title: "Dashboard UI",
      description: "A clean dashboard interface with analytics and statistics.",
      tech: ["React", "CSS"],
      image: "/images/project-dashboard.jpg",
      github: "https://github.com/",
      demo: "#"
    }
  ];

  return (
    <section id="projects" className="section-container">

      <h2 className="section-title">
        My <span className="accent-text">Projects</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">

        {projects.map((project) => {
          const isExternalDemo = project.demo.startsWith("http");

          return (
            <div key={project.title} className="glass-card flex flex-col justify-between overflow-hidden group">

              <div>
                <div className="overflow-hidden rounded-xl bg-gray-100 dark:bg-neutral-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 sm:h-52 object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <h3 className="text-lg sm:text-xl font-bold mt-5 text-gray-900 dark:text-white">
                  {project.title}
                </h3>

                <p className="text-sm sm:text-base text-gray-600 dark:text-neutral-400 mt-3 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex gap-2 flex-wrap mt-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-neutral-300 border border-gray-200 dark:border-neutral-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-5 mt-6 pt-4 border-t border-gray-100 dark:border-neutral-800/80 text-gray-600 dark:text-neutral-400">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} GitHub`}
                  className="inline-flex items-center gap-1.5 text-sm hover:text-gray-900 dark:hover:text-white transition"
                >
                  <Github size={18} /> Code
                </a>

                <a
                  href={project.demo}
                  target={isExternalDemo ? "_blank" : undefined}
                  rel={isExternalDemo ? "noreferrer" : undefined}
                  aria-label={`${project.title} Demo`}
                  className="inline-flex items-center gap-1.5 text-sm hover:text-gray-900 dark:hover:text-white transition"
                >
                  <ExternalLink size={18} /> Live Demo
                </a>
              </div>

            </div>
          );
        })}

      </div>
    </section>
  );
}