import { useEffect, useRef, useState } from "react"
import { askAI } from "../utils/ai"
import { palette as C } from "../theme"

export default function SmartContact({ profile }) {
  const [brief, setBrief] = useState("")
  const [showBrief, setShowBrief] = useState(false)  // ✅ controls visibility
  const [busy, setBusy] = useState(false)
  const inputRef = useRef(null)

  // ✅ Hide brief on ESC
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setShowBrief(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const generate = async () => {
    const idea = (inputRef.current?.value || "").trim()
    if (!idea) return
    setBusy(true); setBrief(""); setShowBrief(true)
    const prompt = `
Turn this rough idea into a concise project brief I can act on.
Return sections: Goal, Audience, Key Features, Tech Suggestions, Timeline, Success Criteria.
Use bullet points. Be concrete.
Idea: ${idea}
`
    try {
      const reply = await askAI({ messages:[{ role:"user", content: prompt }], profile })
      setBrief(reply)
    } catch {
      setBrief("Sorry—couldn't generate a brief right now.")
    } finally { setBusy(false) }
  }

  const copy = async () => { try { await navigator.clipboard.writeText(brief) } catch {} }

  return (
    <section id="contact" className="mx-auto w-[min(1120px,92%)] my-16">
      <h2 className="text-2xl font-bold mb-3">Smart Contact</h2>
      <p className="opacity-80 mb-4">Describe your idea. I’ll turn it into an actionable brief.</p>

      <div className="rounded-2xl p-4 mb-4"
           style={{ background:'rgba(255,255,255,.06)', border:`1px solid ${C.stroke}`, backdropFilter:'blur(8px)' }}>
        <textarea
          ref={inputRef}
          rows={4}
          placeholder="e.g., iOS app for anxiety journaling with offline mode and reminders…"
          className="w-full bg-transparent outline-none"
          style={{ color: C.text }}
        />
        <div className="mt-3 flex gap-2 flex-wrap">
          <button onClick={generate} disabled={busy}
                  className="px-4 py-2 rounded-xl text-sm font-medium"
                  style={{ background:`linear-gradient(135deg, ${C.accentCyan}, ${C.accentAmber})`, border:`1px solid ${C.stroke}`, color:'#0b1f2c', opacity: busy? .7:1 }}>
            {busy ? "Creating…" : "Create brief"}
          </button>

          {brief && !showBrief && (
            <button onClick={() => setShowBrief(true)}
                    className="px-4 py-2 rounded-xl text-sm border"
                    style={{ border:`1px solid ${C.stroke}`, color: C.text }}>
              Show brief
            </button>
          )}

          {brief && (
            <button onClick={copy} className="px-4 py-2 rounded-xl text-sm border"
                    style={{ border:`1px solid ${C.stroke}`, color: C.text }}>
              Copy
            </button>
          )}
        </div>
      </div>

      {/* ✅ Brief panel with close */}
      {brief && showBrief && (
        <div className="relative rounded-2xl p-4 whitespace-pre-wrap"
             style={{ background:'rgba(255,255,255,.05)', border:`1px solid ${C.stroke}`, color: C.text }}>
          {/* Close (hide) button */}
          <button
            onClick={() => setShowBrief(false)}
            aria-label="Close brief"
            className="absolute right-3 top-3 px-2 py-1 rounded-md text-xs"
            style={{ background:'rgba(255,255,255,.08)', border:`1px solid ${C.stroke}` }}
          >
            ✕
          </button>

          {brief}
        </div>
      )}
    </section>
  )
}
