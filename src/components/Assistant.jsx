import { useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { palette as C } from "../theme"
import { askAI } from "../utils/ai"

export default function Assistant({ profile }) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! Ask me about my projects, skills, or experience." },
  ])
  const inputRef = useRef(null)

  const send = async (text) => {
    if (!text.trim()) return
    const next = [...messages, { role: "user", content: text }]
    setMessages(next); setBusy(true)
    try {
      const reply = await askAI({ messages: next, profile })
      setMessages([...next, { role: "assistant", content: reply }])
    } catch {
      setMessages([...next, { role: "assistant", content: "Sorry—couldn’t reach the AI." }])
    } finally { setBusy(false) }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 rounded-full px-4 py-3 text-sm font-medium shadow-lg"
        style={{ color: C.text, background: `linear-gradient(135deg, ${C.accentAmber}, ${C.accentCyan})`, border: `1px solid ${C.stroke}` }}
      >Ask me</button>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 flex items-end justify-end p-4 sm:p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={(e)=>{ if(e.target===e.currentTarget) setOpen(false) }}>
            <motion.div className="w-full sm:w-[420px] max-h-[75vh] rounded-2xl flex flex-col overflow-hidden"
              style={{ background:"linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.04))", border:`1px solid ${C.stroke}`, backdropFilter:"blur(10px)" }}
              initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}>
              <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom:`1px solid ${C.stroke}` }}>
                <div className="font-semibold">Chat with Kaukab’s AI</div>
                <button onClick={()=>setOpen(false)} className="opacity-70 hover:opacity-100">✕</button>
              </div>
              <div className="flex-1 overflow-auto px-4 py-3 space-y-3">
                {messages.map((m,i)=>(
                  <div key={i} className={`max-w-[85%] ${m.role==='user'?'ml-auto text-right':''}`}>
                    <div className="inline-block rounded-2xl px-3 py-2 text-sm"
                      style={{ background: m.role==='user'? 'rgba(255,255,255,.08)':'rgba(255,255,255,.06)', border:`1px solid ${C.stroke}`, color:C.text }}>
                      {m.content}
                    </div>
                  </div>
                ))}
                {busy && <div className="text-xs opacity-70">Thinking…</div>}
              </div>
              <form onSubmit={(e)=>{e.preventDefault(); const v=inputRef.current.value; inputRef.current.value=""; send(v) }} className="px-3 pb-3">
                <div className="flex gap-2">
                  <input ref={inputRef} className="flex-1 px-3 py-2 rounded-xl text-sm outline-none"
                    placeholder="e.g., What’s your iOS stack?" style={{ background:'rgba(255,255,255,.08)', border:`1px solid ${C.stroke}`, color:C.text }} />
                  <button disabled={busy} className="px-3 py-2 rounded-xl text-sm font-medium"
                    style={{ background:`linear-gradient(135deg, ${C.accentCyan}, ${C.accentAmber})`, border:`1px solid ${C.stroke}`, color:'#0b1f2c', opacity: busy? .7:1 }}>Send</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
