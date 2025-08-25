
export default function Certificates() {
  return (
    <section id="certificates" className="py-20 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-center">Certificates</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {[
          {
            title: "Data Analytics with R Programming",
            org: "Infosys Springboard",
          },
          {
            title: "Product Management",
            org: "Oneistox",
          },
          {
            title: "Data Science",
            org: "Diginique TechLabs",
          },
          {
            title: "Excel for Business",
            org: "Coursera",
          },
          {
            title: "SQL for Data Analytics",
            org: "Coursera",
          },
        ].map((cert, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold">{cert.title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{cert.org}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
