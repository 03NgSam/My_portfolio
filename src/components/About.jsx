import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";


export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-center">About Me</h2>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
        {/* Profile Picture (Animated Zoom) */}
        <motion.img
          src="/profile.jpg"
          alt="Samruddi NG"
          className="w-40 h-40 rounded-full object-cover border-4 border-blue-600 shadow-lg"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        />

        {/* About Content (Slide-in) */}
        <motion.div
          className="flex-1"
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            I am <span className="font-semibold">Samruddi NG</span>, an aspiring{" "}
            <span className="font-semibold">Information Science Engineer</span> passionate about{" "}
            <span className="text-blue-600 dark:text-blue-400">
              frontend development, data analysis, and AI applications
            </span>.
            <br />
            <br />
            With hands-on experience in <strong>React, JavaScript, Python, SQL, and R</strong>, I
            have built multiple projects ranging from web applications to
            data-driven machine learning solutions. I am also skilled at working
            with tools like <strong>Excel, Streamlit, MongoDB, and Security Onion</strong>.
            <br />
            <br />
            I enjoy creating impactful projects, exploring data-driven insights,
            and continuously learning to improve my technical and problem-solving
            skills.
          </p>

          {/* Links */}
          <div className="flex gap-4">
            <motion.a
              href="https://github.com/03NgSam"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithub /> GitHub
            </motion.a>

            <motion.a
              href="https://linkedin.com/in/samruddi-ng"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaLinkedin /> LinkedIn
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
