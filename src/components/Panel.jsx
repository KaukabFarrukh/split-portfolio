import { palette as C } from '../theme'

export default function Panel({ children, className = '' }) {
  return (
    <div
      className={`rounded-3xl p-6 ${className}`}
      style={{ background: C.panel, border: `1px solid ${C.stroke}`, backdropFilter: 'blur(10px)' }}
    >
      {children}
    </div>
  )
}
