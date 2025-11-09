import { palette as C } from '../theme'
export default function Tag({ children }) {
  return (
    <span className="px-3 py-1.5 rounded-xl border text-sm"
      style={{ borderColor: C.stroke, background: C.chip }}>
      {children}
    </span>
  )
}
