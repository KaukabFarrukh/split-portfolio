// /api/ask.js — Vercel Node function (no Express needed)
export default async function handler(req, res) {
  try {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).json({ error: 'Method not allowed' });
    }

    // Manually read body (vercel functions don't always auto-parse)
    const bodyText = await new Promise((resolve, reject) => {
      let d = '';
      req.on('data', (c) => (d += c));
      req.on('end', () => resolve(d));
      req.on('error', reject);
    });
    if (!bodyText) return res.status(400).json({ error: 'Empty body' });

    let body;
    try { body = JSON.parse(bodyText); }
    catch { return res.status(400).json({ error: 'Invalid JSON' }); }

    const { messages = [], profile = {} } = body;
    if (!Array.isArray(messages)) {
      return res.status(400).json({ error: 'messages must be an array' });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: 'Missing OPENAI_API_KEY' });
    }

    const system = [
      "You are an assistant on Kaukab Farrukh's portfolio.",
      "Be concise, warm, and specific to the PROFILE JSON.",
      "For projects: problem → approach/tech → impact.",
      "If unsure, say so briefly."
    ].join(' ');

    const payload = {
      model: 'gpt-4o-mini',
      temperature: 0.6,
      max_tokens: 500,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: `PROFILE:\n${JSON.stringify(profile, null, 2)}` },
        ...messages
      ]
    };

    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify(payload)
    });

    if (!r.ok) {
      const detail = await r.text().catch(() => '');
      return res.status(500).json({ error: 'Upstream error', detail });
    }

    const data = await r.json();
    const reply = data?.choices?.[0]?.message?.content ?? 'No reply.';
    return res.status(200).json({ reply });
  } catch (e) {
    console.error('api/ask error:', e);
    return res.status(500).json({ error: e.message || 'Server error' });
  }
}
