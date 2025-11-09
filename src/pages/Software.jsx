// src/pages/Software.jsx
import Header from '../components/Header'
import Section from '../components/Section'
import Panel from '../components/Panel'
import ContactSection from '../components/ContactSection'
import { palette as C } from '../theme'
import Background3D from '../components/Background3D'
import { ArrowUpRight } from 'lucide-react'  // ✅ Add this for icons

export default function Software() {
  return (
    <div className="min-h-screen text-white">
      {/* ✅ Background */}
      <Background3D />

      {/* Header with Back Button */}
      <Header showBack backTo="/" />

      {/* Software Projects Section */}
      <Section id="software-projects" title="Software Projects" right="Javascript • React •Python • AI • Cloud • Web">
        <Panel>
          <div className="grid gap-6 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
            
            {/* Typing Game */}
            <div
              className="rounded-2xl p-6 flex flex-col justify-between transition-transform hover:scale-[1.02]"
              style={{ background: C.panel, border: `1px solid ${C.stroke}` }}
            >
              <div>
                <h3 className="text-lg font-semibold">Typing Game</h3>
                <p className="text-sm text-gray-300">HTML • CSS • JavaScript</p>
                <p className="mt-3 text-sm text-gray-400">
                  Interactive typing speed game with real-time accuracy & WPM tracking, clean UI, and responsive layout.
                </p>
              </div>
              <div className="mt-5 flex gap-3 flex-wrap">
                <a
                  href="https://kaukabfarrukh.github.io/Typing-Game/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl text-sm flex items-center gap-1 hover:opacity-90"
                  style={{ background: C.chip, border: `1px solid ${C.stroke}` }}
                >
                  View live <ArrowUpRight size={14} />
                </a>
                <a
                  href="https://github.com/KaukabFarrukh/Typing-Game"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl text-sm flex items-center gap-1 hover:opacity-90"
                  style={{
                    background: `linear-gradient(135deg, ${C.accentCyan}33, ${C.accentMagenta}33)`,
                    border: `1px solid ${C.stroke}`,
                  }}
                >
                  View repository
                </a>
              </div>
            </div>

            {/* Genesis Design */}
            <div
              className="rounded-2xl p-6 flex flex-col justify-between transition-transform hover:scale-[1.02]"
              style={{ background: C.panel, border: `1px solid ${C.stroke}` }}
            >
              <div>
                <h3 className="text-lg font-semibold">Genesis Design</h3>
                <p className="text-sm text-gray-300">React • Sass • Responsive UI</p>
                <p className="mt-3 text-sm text-gray-400">
                  Modern landing experience showcasing layout, typography, and animation — optimized for all screen sizes.
                </p>
              </div>
              <div className="mt-5 flex gap-3 flex-wrap">
                <a
                  href="https://kaukabfarrukh.github.io/genesis-design-new/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl text-sm flex items-center gap-1 hover:opacity-90"
                  style={{ background: C.chip, border: `1px solid ${C.stroke}` }}
                >
                  View live <ArrowUpRight size={14} />
                </a>
                <a
                  href="https://github.com/KaukabFarrukh/genesis-design-new"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl text-sm flex items-center gap-1 hover:opacity-90"
                  style={{
                    background: `linear-gradient(135deg, ${C.accentCyan}33, ${C.accentMagenta}33)`,
                    border: `1px solid ${C.stroke}`,
                  }}
                >
                  View repository
                </a>
              </div>
            </div>

            {/* Memory Matching Game */}
            <div
              className="rounded-2xl p-6 flex flex-col justify-between transition-transform hover:scale-[1.02]"
              style={{ background: C.panel, border: `1px solid ${C.stroke}` }}
            >
              <div>
                <h3 className="text-lg font-semibold">Memory Matching Game</h3>
                <p className="text-sm text-gray-300">React • HTML • CSS • JavaScript</p>
                <p className="mt-3 text-sm text-gray-400">
                  A playful card-matching game with smooth animations, score tracking, and mobile-friendly controls.
                </p>
              </div>
              <div className="mt-5 flex gap-3 flex-wrap">
                <a
                  href="https://kaukabfarrukh.github.io/memory-matching-game/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl text-sm flex items-center gap-1 hover:opacity-90"
                  style={{ background: C.chip, border: `1px solid ${C.stroke}` }}
                >
                  View live <ArrowUpRight size={14} />
                </a>
                <a
                  href="https://github.com/KaukabFarrukh/memory-matching-game"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl text-sm flex items-center gap-1 hover:opacity-90"
                  style={{
                    background: `linear-gradient(135deg, ${C.accentCyan}33, ${C.accentMagenta}33)`,
                    border: `1px solid ${C.stroke}`,
                  }}
                >
                  View repository
                </a>
              </div>
            </div>
          </div>
        </Panel>
      </Section>

      {/* Contact Section */}
      <ContactSection />
      <div className="h-20" />
    </div>
  )
}
