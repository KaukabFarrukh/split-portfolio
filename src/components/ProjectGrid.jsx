import { useState } from 'react'
import { palette as C } from '../theme'

function Shot({ src, title, fallbackIcon='📱' }) {
  const [err, setErr] = useState(false)

  if (!src || err) {
    // graceful placeholder with page palette
    return (
      <div
        className="w-full h-full flex items-center justify-center"
        style={{
          background:
            `radial-gradient(220px 140px at 30% 20%, ${C.accentMagenta}22, transparent),
             radial-gradient(240px 160px at 70% 80%, ${C.accentCyan}22, transparent),
             #121a33`,
        }}
      >
        <span className="text-5xl">{fallbackIcon}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={title}
      className="w-full h-full object-cover"
      onError={() => setErr(true)}
      loading="lazy"
    />
  )
}

export default function ProjectGrid({ items, fallbackIcon }) {
  return (
    <div className="grid md:grid-cols-3 gap-5">
      {items.map((p) => (
        <a
          key={p.title}
          href={p.link || '#'}
          target={p.link ? '_blank' : '_self'}
          className="group rounded-3xl overflow-hidden"
          style={{ background: C.panel, border: `1px solid ${C.stroke}`, backdropFilter: 'blur(10px)' }}
        >
          {/* image area */}
          <div className="relative aspect-[16/9] overflow-hidden">
            <Shot src={p.shot} title={p.title} fallbackIcon={fallbackIcon} />

            {/* caption overlay - always visible */}
            <div className="absolute inset-x-0 bottom-0 p-4
                            bg-gradient-to-t from-black/55 via-black/25 to-transparent">
              <div className="text-base font-semibold">{p.title}</div>
              <div className="text-xs opacity-90">{p.stack}</div>
            </div>
          </div>

          {/* description below */}
          <div className="p-5">
            <p className="text-sm opacity-90">{p.blurb}</p>
          </div>
        </a>
      ))}
    </div>
  )
}
