import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { palette as C } from "../theme"

const projects = [
  {
    title: "Weather AI",
    type: "Mobile",
    desc: "Real-time weather with AI chat assistant and TTS.",
  },
  {
    title: "Care Support",
    type: "Mobile",
    desc: "A personal health companion designed specially for elders to maintain their health vitals.",
  },
  {
    title: "Tax Shield",
    type: "Mobile",
    desc: "Smart React Native app for automated expense logging, OCR receipt scanning, and AI tax forecasting.",
  },
  {
    title: "AI Chat Bot",
    type: "AI",
    desc: "Conversational assistant powered by OpenAI API.",
  },
  {
    title: "Sales Analytics Dashboard",
    type: "AI",
    desc: "Data modeling and visualization using Python and Power BI.",
  },
  {
    title: "Genesis Design",
    type: "Web",
    desc: "Modern interactive layout webpage of a product designer",
  },
]

export default function ProjectsShowcase() {
  const [filter, setFilter] = useState("All")

  const categories = ["All", "Mobile", "AI", "Web"]
  const filtered = projects.filter(
    (p) => filter === "All" || p.type === filter
  )

  return (
    <div className="my-20">
      <h2 className="text-center text-2xl md:text-3xl font-bold mb-8">Projects</h2>

      {/* Filter buttons */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full transition-all ${
              filter === cat
                ? "bg-gradient-to-r from-cyan-400 to-pink-500 text-white"
                : "bg-transparent border border-gray-500 text-gray-300 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects grid */}
      <div className="grid gap-6 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 max-w-6xl mx-auto">
        <AnimatePresence>
          {filtered.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-2xl p-6"
              style={{
                background: C.panel,
                border: `1px solid ${C.stroke}`,
              }}
            >
              <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-gray-400 mb-2">{p.type}</p>
              <p className="text-sm text-gray-300">{p.desc}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
