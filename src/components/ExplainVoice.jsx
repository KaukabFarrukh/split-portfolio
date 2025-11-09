import { useState } from "react"
import { askAI } from "../utils/ai"
import { speak, stopSpeech } from "../utils/tts"
import { palette as C } from "../theme"

export default function ExplainVoice({ project, profile }) {
  const [busy, setBusy] = useState(false)
  const handleClick = async () => {
    if (busy) return
    setBusy(true); stopSpeech()

    const prompt = [
      `Explain the project "${project.title}".`,
      project.gist ? `Context: ${project.gist}` : "",
      project.tags?.length ? `Tags: ${project.tags.join(", ")}` : "",
      "Give a 15–25 second spoken summary: problem, approach/tech, impact. Short sentences."
    ].join(" ")

    try {
      const reply = await askAI({ messages: [{ role:"user", content: prompt }], profile })
      speak(reply, { rate: 1.02, pitch: 1, voiceHint: "Samantha" })
    } catch {
      speak("Sorry, I couldn't fetch the explanation right now.")
    } finally { setBusy(false) }
  }

  return (
    <button
      aria-label="Explain this project"
      onClick={handleClick}
      className="rounded-full p-2 transition active:scale-95"
      style={{ background:'rgba(255,255,255,.10)', border:`1px solid ${C.stroke}`, color: C.text }}
      title="Explain with voice"
    >
      {busy ? "🔊…" : "🎙️"}
    </button>
  )
}
