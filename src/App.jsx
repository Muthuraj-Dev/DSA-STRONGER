import { useEffect, useMemo, useRef, useState } from 'react'
import { patterns } from './data/pattern1.js'

const KEY = 'dsa-stronger-v1'
// Pattern 2 was rebuilt (HashSet + HashMap). Carry old status/notes over to the matching new problems.
const P2_MAP = { 1: 1, 2: 31, 3: 5, 4: 37, 5: 2, 6: 44, 7: 4, 8: 34, 9: 49, 10: 6, 11: 7, 12: 8, 13: 9, 14: 12, 15: 25, 16: 43, 17: 61, 18: 62, 19: 41, 20: 47, 21: 63, 22: 48, 23: 55, 24: 15, 25: 19, 26: 58, 27: 59, 28: 60, 29: 20, 30: 54 }
const MIGRATED = 'dsa-stronger-p2-v2'
const load = () => {
  let data
  try { data = JSON.parse(localStorage.getItem(KEY)) || {} } catch { data = {} }
  if (!localStorage.getItem(MIGRATED)) {
    const out = {}
    for (const [k, v] of Object.entries(data)) {
      if (!k.startsWith('p2-')) out[k] = v
      else {
        const nid = P2_MAP[Number(k.slice(3))]
        if (nid) out[`p2-${nid}`] = v
      }
    }
    data = out
    localStorage.setItem(MIGRATED, '1')
  }
  return data
}

// WhatsApp-style ticks: one tick = rework, two overlapping ticks = done
function Tick({ double }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <svg className="tick" viewBox="0 0 22 14" width="22" height="14" aria-hidden="true">
      <path d="M2 7.5l4 4L14 2.5" {...p} />
      {double && <path d="M9 10.5l1.2 1L18 2.5" {...p} />}
    </svg>
  )
}
const ICON = { todo: <span>○</span>, rework: <Tick />, done: <Tick double /> }

const STATUSES = [
  { id: 'todo', label: 'Not yet', icon: ICON.todo },
  { id: 'rework', label: 'Rework', icon: ICON.rework },
  { id: 'done', label: 'Done', icon: ICON.done },
]
// older saves used { done: true }
const statusOf = (e) => e?.status ?? (e?.done ? 'done' : 'todo')

export default function App() {
  const [patternId, setPatternId] = useState(patterns[0].id)
  const pattern = patterns.find((x) => x.id === patternId)
  const [progress, setProgress] = useState(load) // { "p1-3": { done, code } }
  const [current, setCurrent] = useState(1)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('') // global search (top bar)
  const [pquery, setPquery] = useState('') // search inside the current pattern
  const [searchOpen, setSearchOpen] = useState(false)
  const inputRef = useRef(null)
  useEffect(() => setPquery(''), [patternId])
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(true) }
      else if (e.key === 'Escape') { setSearchOpen(false); setQuery('') }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => { if (searchOpen) inputRef.current?.focus() }, [searchOpen])
  const [theme, setTheme] = useState(() => localStorage.getItem('dsa-theme') || 'light')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('dsa-theme', theme)
  }, [theme])

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(progress)), [progress])

  const problem = pattern.problems.find((q) => q.id === current)
  const pk = `${pattern.id}-${problem.id}`
  const entry = progress[pk] || {}

  const statusFor = (q) => statusOf(progress[`${pattern.id}-${q.id}`])
  const count = (st) => pattern.problems.filter((q) => statusFor(q) === st).length
  const doneCount = count('done')
  const reworkCount = count('rework')
  const total = pattern.problems.length
  const solved = doneCount + reworkCount
  const pct = Math.round((solved / total) * 100)

  const visible = useMemo(
    () => {
      const words = pquery.toLowerCase().split(/\s+/).filter(Boolean)
      return pattern.problems.filter((q) => {
        if (filter !== 'all' && statusFor(q) !== filter) return false
        const hay = `${q.title} ${q.input} ${q.expected}`.toLowerCase()
        return words.every((w) => hay.includes(w))
      })
    },
    [pattern, progress, filter, pquery],
  )

  // search across ALL patterns: title, input and expected output
  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return null
    return patterns.flatMap((p, pi) =>
      p.problems
        .filter((q) => {
          const hay = `${q.title} ${q.input} ${q.expected} ${q.group ?? ''}`.toLowerCase()
          return words.every((w) => hay.includes(w))
        })
        .map((q) => ({ q, p, pi })),
    )
  }, [query])
  const openResult = (p, q) => { setPatternId(p.id); setCurrent(q.id); setQuery(''); setPquery(''); setSearchOpen(false) }

  const update = (patch) => setProgress((s) => ({ ...s, [pk]: { ...s[pk], ...patch } }))
  const [copied, setCopied] = useState(false)
  const copyInput = async () => {
    await navigator.clipboard.writeText(problem.input)
    setCopied(true)
    setTimeout(() => setCopied(false), 1200)
  }
  const resetPattern = () => {
    if (!window.confirm(`Reset all statuses for "${pattern.name}" back to Not yet?\n\nYour notes are kept.`)) return
    setProgress((s) => {
      const out = { ...s }
      pattern.problems.forEach((q) => {
        const k = `${pattern.id}-${q.id}`
        if (out[k]) out[k] = { notes: out[k].notes }
      })
      return out
    })
  }
  const select = (id) => setCurrent(id)
  const next = () => {
    const nxt = pattern.problems.find((q) => q.id > current && statusFor(q) !== 'done')
      ?? pattern.problems[Math.min(current, pattern.problems.length - 1)]
    select(nxt.id)
  }

  return (
    <div className="shell">
      {searchOpen && (
        <div className="overlay" onMouseDown={() => { setSearchOpen(false); setQuery('') }}>
          <div className="palette" onMouseDown={(e) => e.stopPropagation()}>
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search all patterns…  (title, input or output)"
              aria-label="Search all patterns"
            />
            {results ? (
              <ol>
                <li className="count">{results.length} result{results.length === 1 ? '' : 's'} across all patterns</li>
                {results.map(({ q, p, pi }) => {
                  const st = statusOf(progress[`${p.id}-${q.id}`])
                  return (
                    <li key={`${p.id}-${q.id}`}>
                      <button onClick={() => openResult(p, q)} className={st}>
                        <b>{String(q.no ?? q.id).padStart(2, '0')}</b>
                        <span>
                          {q.title}
                          <small className="where">Pattern {pi + 1} · {p.name}{q.group ? ` · ${q.group}` : ''}</small>
                        </span>
                        <em>{st === 'todo' ? '' : ICON[st]}</em>
                      </button>
                    </li>
                  )
                })}
              </ol>
            ) : (
              <p className="hint">Type to search every problem in every pattern. Esc to close.</p>
            )}
          </div>
        </div>
      )}
    <div className="app">
      <aside className="side">
        <div className="brand">
          <h1>DSA <span>Stronger</span></h1>
          <button className="iconbtn" onClick={() => setSearchOpen(true)} title="Search all patterns (⌘K)" aria-label="Search all patterns">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          </button>
        </div>
        <div className="patterns">
          {patterns.map((x, i) => (
            <button key={x.id} className={x.id === patternId ? 'on' : ''} onClick={() => { setPatternId(x.id); select(x.problems[0].id) }}>
              <small>Pattern {i + 1}</small>{x.name}
            </button>
          ))}
          <button className="theme" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}
          </button>
          <div className="soon">More patterns coming — send the next list.</div>
        </div>
      </aside>

      <nav className="list">
        <header>
          <h2>{pattern.name}</h2>
          <p>{pattern.blurb}</p>
          <div className="bar">
            <i className="d" style={{ width: `${(doneCount / total) * 100}%` }} />
            <i className="r" style={{ width: `${(reworkCount / total) * 100}%` }} />
          </div>
          <div className="meta">
            <span>{solved} / {total} solved · {reworkCount} to practise again · {pct}%</span>
            <button className="reset" onClick={resetPattern}>Reset all</button>
          </div>
          <div className="search">
            <input
              type="search"
              value={pquery}
              onChange={(e) => setPquery(e.target.value)}
              onKeyDown={(e) => e.key === 'Escape' && setPquery('')}
              placeholder="Search in this pattern…"
              aria-label="Search in this pattern"
            />
          </div>
          <div className="tabs">
            {[['all', 'All'], ['todo', 'Not yet'], ['rework', 'Rework'], ['done', 'Done']].map(([f, label]) => (
              <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>{label}</button>
            ))}
          </div>
        </header>
        <ol>
          {visible.map((q, i) => {
            const st = statusFor(q)
            const newGroup = q.group && q.group !== visible[i - 1]?.group
            return (
              <li key={q.id}>
                {newGroup && <div className="group">{q.group}</div>}
                <button className={`${q.id === current ? 'on' : ''} ${st}`} onClick={() => select(q.id)}>
                  <b>{String(q.no ?? q.id).padStart(2, '0')}</b>
                  <span>{q.title}</span>
                  <em>{st === 'todo' ? '' : ICON[st]}</em>
                </button>
              </li>
            )
          })}
          {visible.length === 0 && <li className="count">No problems match.</li>}
        </ol>
      </nav>

      <main className="work">
        <div className="head">
          <div>
            <small>Pattern {patterns.indexOf(pattern) + 1} · {problem.group ? `${problem.group} · ` : ''}Problem {problem.no ?? problem.id}</small>
            <h2>{problem.title}</h2>
          </div>
          <div className="status" role="radiogroup" aria-label="Status">
            {STATUSES.map((st) => (
              <button
                key={st.id}
                role="radio"
                aria-checked={statusOf(entry) === st.id}
                className={`${st.id} ${statusOf(entry) === st.id ? 'on' : ''}`}
                onClick={() => update({ status: st.id, done: undefined })}
              >
                <i>{st.icon}</i> {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="io">
          <div>
            <small>Input</small>
            <code>{problem.input}</code>
            <button className="copy" onClick={copyInput} title="Copy input" aria-label="Copy input">
              {copied ? (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></svg>
              )}
            </button>
          </div>
          <div><small>Expected output</small><code>{problem.expected}</code></div>
        </div>

        <label className="notes">
          <small>My notes (approach, mistakes, complexity)</small>
          <textarea spellCheck="false" value={entry.notes ?? ''} onChange={(e) => update({ notes: e.target.value })} placeholder="Write your approach here after solving in DartPad..." />
        </label>

        <div className="actions">
          <a className="btn primary" href="https://dartpad.dev" target="_blank" rel="noreferrer">Open DartPad ↗</a>
          <button onClick={next} className="ghost">Next →</button>
        </div>
      </main>
    </div>
    </div>
  )
}
