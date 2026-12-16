import {
  Code2,
  Database,
  Palette,
  Monitor,
  Smartphone
} from "lucide-react";
import { Github } from "./SocialIcons";

export default function Skills() {

  const skills = [
    { name: "HTML & CSS", level: "90%", icon: Code2 },
    { name: "JavaScript", level: "85%", icon: Code2 },
    { name: "React.js", level: "80%", icon: Monitor },
    { name: "Tailwind CSS", level: "90%", icon: Palette },
    { name: "Node.js", level: "70%", icon: Database },
    { name: "Git & GitHub", level: "80%", icon: Github },
    { name: "Responsive Design", level: "90%", icon: Smartphone },
  ];

  return (
    <section id="skills" className="section-container">

      <h2 className="section-title">
        My <span className="accent-text">Skills</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 max-w-5xl mx-auto">

        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <div key={skill.name} className="glass-card">

              <div className="flex justify-between items-center gap-3 mb-4">
                <div className="flex gap-3 items-center min-w-0">
                  <Icon className="text-blue-600 dark:text-blue-400 shrink-0" size={22} />
                  <span className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white truncate">{skill.name}</span>
                </div>

                <span className="text-sm sm:text-base text-blue-600 dark:text-blue-400 font-medium shrink-0">
                  {skill.level}
                </span>
              </div>

              <div className="h-2 rounded-full bg-gray-200 dark:bg-neutral-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-blue-600 dark:bg-blue-500 transition-all duration-500"
                  style={{ width: skill.level }}
                />
              </div>

            </div>
          );
        })}

      </div>
    </section>
  );
}