// Shared status icons / helpers
// WhatsApp-style ticks: one tick = rework, two overlapping ticks = done
export function Tick({ double }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <svg className="tick" viewBox="0 0 22 14" width="22" height="14" aria-hidden="true">
      <path d="M2 7.5l4 4L14 2.5" {...p} />
      {double && <path d="M9 10.5l1.2 1L18 2.5" {...p} />}
    </svg>
  )
}
export const ICON = { todo: <span>○</span>, rework: <Tick />, done: <Tick double /> }

export const STATUSES = [
  { id: 'todo', label: 'Not yet', icon: ICON.todo },
  { id: 'rework', label: 'Rework', icon: ICON.rework },
  { id: 'done', label: 'Done', icon: ICON.done },
]
// older saves used { done: true }
export const statusOf = (e) => e?.status ?? (e?.done ? 'done' : 'todo')
