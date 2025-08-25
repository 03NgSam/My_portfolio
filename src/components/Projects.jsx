import { motion } from "framer-motion";


export default function Projects() {
  const projects = [
    {
      title: "Craftopia – DIY Craft Hub",
      desc: "A hobby hub website with dynamic UI, popups, and validation for DIY enthusiasts.",
      tools: "HTML, CSS, JavaScript, SQL",
    },
    {
      title: "Affiliate Marketing Blog",
      desc: "SEO-optimized blog hosted on Blogspot, focused on affiliate marketing content.",
      tools: "Blogspot, SEO",
    },
    {
      title: "Spotify Sound Insights",
      desc: "Analyzed Spotify dataset to predict song popularity using machine learning techniques.",
      tools: "R, Excel",
    },
    {
      title: "Amazon Data Analysis",
      desc: "Explored Amazon sales dataset to uncover business insights and visualize trends.",
      tools: "Python, Pandas, Excel",
    },
    {
      title: "YouTube Data Harvesting & Warehousing",
      desc: "Built a Streamlit app to harvest and analyze YouTube data stored in MongoDB & SQL.",
      tools: "Python, MongoDB, SQL, Streamlit",
    },
    {
      title: "Patient Data Segmentation (MIMIC-III)",
      desc: "Applied NLP and clustering to segment patient records for healthcare insights.",
      tools: "Python, SpaCy, BERT, KMeans",
    },
    {
      title: "Intrusion Detection System (IDS)",
      desc: "Implemented IDS using Snort and Security Onion to detect malicious activity.",
      tools: "Snort, Security Onion, Wireshark",
    },
    {
      title: "FinSecure – AI Fraud Detection",
      desc: "AI-driven risk assessment and fraud detection system for financial security in India.",
      tools: "Python, ML, Finance Datasets",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-gray-100 dark:bg-gray-800">
      <h2 className="text-3xl font-bold mb-10 text-center">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow hover:shadow-xl transition cursor-pointer"
          >
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-2">{project.desc}</p>
            <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
              Tools: {project.tools}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
