import { BriefcaseBusiness } from "lucide-react";

export default function Experience() {

  const experiences = [
    {
      role: "Frontend Developer",
      company: "Your Company",
      date: "2025 - Present",
      description: "Developing responsive websites using React.js and Tailwind CSS."
    },
    {
      role: "Web Development Intern",
      company: "Your Company",
      date: "2024 - 2025",
      description: "Worked on modern web interfaces and improved frontend development skills."
    }
  ];

  return (
    <section id="experience" className="section-container">

      <h2 className="section-title">
        My <span className="accent-text">Experience</span>
      </h2>

      <div className="max-w-3xl mx-auto space-y-5 sm:space-y-6">

        {experiences.map((item, index) => (
          <div key={index} className="glass-card flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">

            <div className="p-3 h-fit w-fit rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 shrink-0">
              <BriefcaseBusiness size={24} />
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">{item.role}</h3>

              <p className="text-blue-600 dark:text-blue-400 font-medium mt-1">
                {item.company}
              </p>

              <p className="text-sm text-gray-500 dark:text-neutral-400 mt-1.5">
                {item.date}
              </p>

              <p className="text-sm sm:text-base text-gray-600 dark:text-neutral-400 mt-3 leading-relaxed">
                {item.description}
              </p>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}