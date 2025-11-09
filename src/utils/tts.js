export function speak(text, { rate = 1.02, pitch = 1, lang = "en-US", voiceHint = "Samantha" } = {}) {
  try {
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.rate = rate; u.pitch = pitch; u.lang = lang
    const vs = window.speechSynthesis.getVoices()
    const v = vs.find(v => v.name.includes(voiceHint)) || vs.find(v => v.lang.startsWith("en")) || vs[0]
    if (v) u.voice = v
    window.speechSynthesis.speak(u)
  } catch {}
}
export function stopSpeech(){ try{ window.speechSynthesis.cancel() }catch{} }
