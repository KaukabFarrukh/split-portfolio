// src/theme.js
//
// Brand palette: Navy → Steel Blue → Teal → Mint

export const palette = {
  // Backgrounds
  bgA: '#13293D',           // deep navy
  bgB: '#265D7A',           // steel blue

  // Accents mapped to your new scheme
  accentCyan:    '#67C7C6', // teal
  accentMagenta: '#265D7A', // reused as steel blue accent (keeps existing refs working)
  accentAmber:   '#A7E4DB', // mint highlight

  // UI tokens (slightly lighter to sit on the deeper background)

  panel:  'rgba(0,0,0,.20)',
  stroke: 'rgba(255,255,255,.10)',
  text:   'rgba(255,255,255,.96)',
  chip:   'rgba(255,255,255,.08)',
};

// ---------- Helpers ----------

// Soft site-wide gradient using your brand tones
export const softSpace = (C = palette) =>
  `radial-gradient(1000px 560px at 15% -10%, ${hexA(C.accentMagenta, 0.18)}, transparent),
   radial-gradient(900px 500px at 110% 0%, ${hexA(C.accentCyan, 0.18)}, transparent),
   linear-gradient(135deg, ${C.bgA}, ${C.bgB})`;

// Glassy panel style
export const panel = (C = palette) => ({
  background: C.panel,
  border: `1px solid ${C.stroke}`,
  backdropFilter: 'blur(10px)',
});

// Small chip/pill style
export const chip = (C = palette) => ({
  background: C.chip,
  border: `1px solid ${C.stroke}`,
});

// Utility: apply alpha to a hex color
function hexA(hex, a = 1) {
  // normalize #RGB/#RRGGBB
  const c = hex.replace('#','')
  const v = c.length === 3
    ? c.split('').map(x => parseInt(x + x, 16))
    : [parseInt(c.slice(0,2),16), parseInt(c.slice(2,4),16), parseInt(c.slice(4,6),16)]
  return `rgba(${v[0]}, ${v[1]}, ${v[2]}, ${a})`
}
