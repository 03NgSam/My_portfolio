import { motion } from "framer-motion";


export default function Skills() {
  const skills = [
    { name: "React", level: "80%" },
    { name: "JavaScript", level: "75%" },
    { name: "Python", level: "85%" },
    { name: "SQL", level: "70%" },
    { name: "R Programming", level: "65%" },
    { name: "Tailwind CSS", level: "70%" },
  ];

  return (
    <section id="skills" className="py-20 px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-center">Skills</h2>

      <div className="space-y-6">
        {skills.map((skill, i) => (
          <div key={i}>
            <div className="flex justify-between mb-1">
              <span>{skill.name}</span>
              <span>{skill.level}</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: skill.level }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="bg-blue-600 h-3 rounded-full"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
