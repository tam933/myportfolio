export default function About() {
  return (
    <section id="about" className="section-container">

      <h2 className="section-title">
        About <span className="accent-text">Tamanna </span>
      </h2>

      <div className="max-w-3xl mx-auto text-center">

        <p className="text-gray-600 dark:text-neutral-400 text-base sm:text-lg leading-relaxed sm:leading-8">
          I'm a passionate developer who loves building beautiful
          and functional web applications. I enjoy learning new
          technologies, solving problems and turning creative
          ideas into reality.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-10 sm:mt-12">

          {[
            ["1+", "Years Experience"],
            ["10+", "Projects Completed"],
            ["5+", "Technologies"],
          ].map(([number, label]) => (
            <div key={label} className="glass-card">
              <h3 className="text-2xl sm:text-3xl font-bold accent-text">
                {number}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-neutral-400 mt-2">{label}</p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}