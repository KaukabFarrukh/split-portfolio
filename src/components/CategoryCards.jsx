import { Link } from 'react-router-dom'
import { palette as C } from '../theme'

export default function CategoryCards() {
  const cards = [
    { to: '/mobile',   title: 'Mobile Development',      desc: 'iOS · Android · React Native', icon: '📱' },
    { to: '/software', title: 'Software/AI & Data',      desc: 'Web · AI · Data · Cloud',       icon: '🧠' },
  ]
  return (
    <div className="grid md:grid-cols-2 gap-5">
      {cards.map(c => (
        <Link
          key={c.to}
          to={c.to}
          className="rounded-3xl p-6 transition will-change-transform hover:-translate-y-0.5 hover:[transform:perspective(700px)_rotateX(2deg)]"
          style={{ background: C.panel, border: `1px solid ${C.stroke}`, backdropFilter:'blur(10px)' }}
        >
          <div className="text-3xl">{c.icon}</div>
          <div className="text-xl font-semibold mt-2">{c.title}</div>
          <div className="text-sm opacity-80">{c.desc}</div>
        </Link>
      ))}
    </div>
  )
}
