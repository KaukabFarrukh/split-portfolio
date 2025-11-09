import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";
import { palette as C } from "../theme";

export default function ContactSection() {
  const contacts = [
    {
      icon: <FaEnvelope size={28} />,
      link: "mailto:kaukabfarrukh4@gmail.com",
      label: "Email",
    },
    {
      icon: <FaLinkedin size={28} />,
      link: "https://www.linkedin.com/in/kaukab-farrukh/",
      label: "LinkedIn",
    },
    {
      icon: <FaGithub size={28} />,
      link: "https://github.com/KaukabFarrukh",
      label: "GitHub",
    },
  ];

  return (
    <section id="contact" className="py-24 flex flex-col items-center justify-center">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-3xl font-semibold mb-10 text-white tracking-wide"
      >
        Contact Me
      </motion.h2>

      <div className="flex gap-10">
        {contacts.map((c, i) => (
          <motion.a
            key={i}
            href={c.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={c.label}
            whileHover={{ scale: 1.15, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center w-14 h-14 rounded-2xl text-white"
            style={{
              background: `linear-gradient(135deg, ${C.accentCyan}88, ${C.accentMagenta}88)`,
              border: `1px solid ${C.stroke}`,
              boxShadow: `0 4px 15px ${C.accentMagenta}33`,
            }}
          >
            {c.icon}
          </motion.a>
        ))}
      </div>
    </section>
  );
}
