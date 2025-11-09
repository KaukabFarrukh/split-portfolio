import Tag from './Tag'
export default function SkillsRow({ items }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map(s => <Tag key={s}>{s}</Tag>)}
    </div>
  )
}
