import { motion } from "framer-motion"
import { SiSwift, SiKotlin, SiReact, SiExpo,SiFirebase,SiOpenai,SiJavascript,SiHtml5,SiCss3,SiPython,SiMysql,SiFigma, SiGithub } from "react-icons/si"

import { FaMicrosoft, FaChartBar } from "react-icons/fa"

import { palette as C } from "../theme"

const techItems = [
  { icon: <SiSwift />, name: "Swift" },
  { icon: <SiKotlin />, name: "Kotlin" },
  { icon: <SiReact />, name: "React / React Native" },
  { icon: <SiExpo />, name: "Expo" },
  { icon: <SiFirebase />, name: "Firebase" },
  { icon: <SiOpenai />, name: "OpenAI" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiCss3 />, name: "CSS" },
  { icon: <SiPython />, name: "Python" },
  { icon: <FaMicrosoft />, name: "Azure" },
  { icon: <SiMysql />, name: "SQL" },
  { icon: <FaChartBar />, name: "Power BI" },
  { icon: <SiFigma />, name: "Figma" },
  { icon: <SiGithub />, name: "GitHub" },
]

export default function TechStack() {
  return (
    <div className="text-center my-16">
      <h2 className="text-2xl md:text-3xl font-bold mb-10">Tech Stack</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {techItems.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.2, rotateY: 10 }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
            className="flex flex-col items-center text-4xl md:text-5xl p-4 rounded-2xl"
            style={{
              color: C.accentCyan,
              background: C.chip,
              border: `1px solid ${C.stroke}`,
              boxShadow: `0 0 20px ${C.accentCyan}20`,
            }}
          >
            {item.icon}
            <p className="text-sm mt-2 text-gray-300">{item.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
