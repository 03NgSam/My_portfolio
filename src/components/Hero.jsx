import { motion } from "framer-motion";


export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-6">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-extrabold mb-4"
      >
        Hi, I’m <span className="text-blue-600">Samruddi</span>
      </motion.h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
        Information Science Engineer | Frontend Developer | Data Analyst
      </p>
      <div className="space-x-4">
        <a href="#projects" className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition">View Projects</a>
        <a href="/Samruddi_Resume.pdf" download className="border border-blue-600 text-blue-600 dark:text-blue-400 px-6 py-2 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-800 transition">Download Resume</a>
      </div>
    </section>
  );
}
