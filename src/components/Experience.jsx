
export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-center">Experience</h2>

      <div className="space-y-8">
        {/* Intern Experience */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold">Intern – Oneistox</h3>
          <p className="text-gray-600 dark:text-gray-300 italic mb-2">
            Jan 2023 – Mar 2023 | Remote
          </p>
          <ul className="list-disc list-inside text-gray-700 dark:text-gray-400">
            <li>Worked on product management fundamentals.</li>
            <li>Collaborated with mentors on real-world product case studies.</li>
            <li>Learned cross-functional teamwork and agile workflow basics.</li>
          </ul>
        </div>

        {/* Another Example Experience */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold">Intern – Diginique TechLabs</h3>
          <p className="text-gray-600 dark:text-gray-300 italic mb-2">
            Aug 2022 – Oct 2022 | Remote
          </p>
          <ul className="list-disc list-inside text-gray-700 dark:text-gray-400">
            <li>Focused on data science fundamentals using Python.</li>
            <li>Worked on exploratory data analysis (EDA) and visualization.</li>
            <li>Implemented mini-projects involving ML model building.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
