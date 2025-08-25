import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";


export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",   // 👉 replace with EmailJS Service ID
        "YOUR_TEMPLATE_ID",  // 👉 replace with EmailJS Template ID
        form.current,
        "YOUR_PUBLIC_KEY"    // 👉 replace with EmailJS Public Key
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("❌ Failed to send. Error: " + error.text);
        }
      );
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-4xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-10">Contact Me</h2>

      <motion.form
        ref={form}
        onSubmit={sendEmail}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-lg mx-auto bg-white dark:bg-gray-900 p-6 rounded-xl shadow space-y-4"
      >
        <input
          type="text"
          name="from_name"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg dark:bg-gray-800"
          required
        />
        <input
          type="email"
          name="from_email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg dark:bg-gray-800"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="4"
          className="w-full p-3 border rounded-lg dark:bg-gray-800"
          required
        ></textarea>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </motion.form>
    </section>
  );
}
