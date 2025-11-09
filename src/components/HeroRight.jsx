import Panel from './Panel'
import Tag from './Tag'
import { useRef } from 'react'

export default function HeroRight({ image = '/techwoman.png' }) {
  const cardRef = useRef(null)

  // simple parallax tilt
  const onMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg) translateZ(0)`
  }
  const reset = () => { if (cardRef.current) cardRef.current.style.transform = 'perspective(900px) rotateY(0) rotateX(0)' }

  return (
    <div className="mx-auto max-w-6xl px-5 pt-24">
      <Panel>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: text */}
          <div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">Welcome.</h1>
            <p className="mt-4 text-lg opacity-90">
              I design and build engaging digital experiences where creativity meets intelligence.From <b>AI-powered Mobile Apps </b>to interactive <b>Websites</b>,
              I bring ideas to life through thoughtful design and smart technology.
              With a background in <b>Data Analytics</b> and <b>Microsoft Azure</b>, I love turning data into meaningful insights and blending them seamlessly with AI-driven interactions.
              My goal is to create solutions that not only look great but also think, learn, and respond — making every experience more human and connected.
            </p>
            <div className="mt-6 flex gap-2 flex-wrap">
              <Tag>iOS/Android</Tag><Tag>SwiftUi</Tag><Tag>Kotlin/Jetpack Compose</Tag><Tag>React/React Native</Tag><Tag>HTML & CSS</Tag><Tag>JavaScript</Tag>
              <Tag>Azure/OpenAI</Tag><Tag>Python</Tag><Tag>PowerBI</Tag><Tag>SQL</Tag>
            </div>
          </div>

          {/* Right: portrait with neon frame + tilt */}
          <div
            ref={cardRef}
            onMouseMove={onMove}
            onMouseLeave={reset}
            className="w-full rounded-2xl overflow-hidden border relative"
            style={{
              borderColor: 'rgba(255,255,255,.12)',
              transition: 'transform 120ms ease-out'
            }}
          >
            {/* glow frame */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none"
                 style={{ boxShadow: '0 0 0 3px rgba(45,226,230,.35), 0 0 32px rgba(255,88,198,.22) inset' }}/>
            <img
              src={image}
              alt="portrait"
              className="w-full h-full object-cover"
              onError={(e)=>{ e.currentTarget.src=''; e.currentTarget.style.height='320px'; e.currentTarget.style.background='#141a35' }}
            />
          </div>
        </div>
      </Panel>
    </div>
  )
}
