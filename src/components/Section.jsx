export default function Section({ id, title, right, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 pt-14">
      <div className="flex items-end justify-between">
        <h2 className="text-xl font-semibold">{title}</h2>
        {right ? <div className="text-xs opacity-70">{right}</div> : null}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  )
}
