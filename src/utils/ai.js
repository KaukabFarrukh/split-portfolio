// src/utils/ai.js
const API_PATH = "/api/ask"

export async function askAI({ messages, profile }) {
  const r = await fetch("/api/ask", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ messages, profile })
});
  if (!r.ok) throw new Error(await r.text())
  const data = await r.json()
  return data.reply
}




