// src/components/Header.jsx
import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { palette as C } from '../theme'
// icons (react-icons is already in your project)
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa'

export default function Header({
  showBack = false,
  backTo = '/',
}) {
  const cardRef = useRef(null)
  const navigate = useNavigate()

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const rx = useSpring(rotateX, { stiffness: 150, damping: 15 })
  const ry = useSpring(rotateY, { stiffness: 150, damping: 15 })

  const handleMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    const dx = px * 2 - 1
    const dy = py * 2 - 1
    const maxTilt = 6
    rotateY.set(dx * maxTilt)
    rotateX.set(-dy * maxTilt)
  }

  const handleLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  const chip = {
    background: C.chip,
    border: `1px solid ${C.stroke}`,
    color: C.text,
  }

  const grad = {
    background: `linear-gradient(135deg, ${C.accentCyan}33, ${C.accentMagenta}33)`,
    border: `1px solid ${C.stroke}`,
    color: C.text,
  }

  const iconBtn =
    'grid place-items-center w-10 h-10 rounded-xl transition-transform duration-200 hover:scale-105'

  return (
    <div className="relative z-10 mt-5">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX: rx,
          rotateY: ry,
          transformStyle: 'preserve-3d',
          boxShadow: `0 12px 50px ${C.accentMagenta}1f, 0 6px 24px ${C.accentCyan}14`,
        }}
        className="mx-auto w-[min(1120px,92%)] rounded-2xl backdrop-blur-md border 
                   flex items-center justify-between px-6 py-4 relative"
      >
        {/* glass */}
        <div
          className="absolute inset-0 rounded-2xl -z-10"
          style={{ background: C.panel, border: `1px solid ${C.stroke}` }}
        />

        {/* LEFT: back + name */}
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={() => navigate(backTo)}
              className="px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105"
              style={grad}
              aria-label="Go back"
            >
              ←
            </button>
          )}

          <motion.div
            className="font-extrabold select-none"
            style={{
              display: 'inline-block',
              fontSize: '1.8rem',
              letterSpacing: '0.03em',
              backgroundImage: `linear-gradient(90deg, ${C.accentAmber}, ${C.accentCyan})`,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              WebkitTextFillColor: 'transparent',
              textShadow: `0 2px 18px rgba(103,199,198,.25)`,
              willChange: 'transform',
            }}
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          >
            Kaukab Farrukh
          </motion.div>
        </div>

        {/* RIGHT: social + actions */}
        <nav className="flex items-center gap-3">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/kaukab-farrukh/"
            target="_blank"
            rel="noopener noreferrer"
            className={iconBtn}
            style={chip}
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <FaLinkedin size={18} />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/KaukabFarrukh"
            target="_blank"
            rel="noopener noreferrer"
            className={iconBtn}
            style={chip}
            aria-label="GitHub"
            title="GitHub"
          >
            <FaGithub size={18} />
          </a>

          {/* Download CV */}
          <a
            href="/cv/kaukab-farrukh-cv.docx copy.pdf"
            download
            className="px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-transform duration-200 hover:scale-105"
            style={grad}
          >
            <FaDownload size={16} />
            <span>CV</span>
          </a>

          {/* Contact */}
          <a
            href="#contact"
            className="px-4 py-2 rounded-xl text-sm font-medium transition-transform duration-200 hover:scale-105"
            style={chip}
          >
            Contact
          </a>
        </nav>
      </motion.div>
    </div>
  )
}
