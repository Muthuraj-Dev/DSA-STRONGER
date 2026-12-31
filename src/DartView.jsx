import { useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ICON, STATUSES, statusOf } from './ui.jsx'

export function Code({ children }) {
  const [copied, setCopied] = useState(false)
  const text = String(children).replace(/\n$/, '')
  const copy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1200)
  }
  return (
    <div className="codeblock">
      <button className="copy" onClick={copy} title="Copy code" aria-label="Copy code">
        {copied ? (
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></svg>
        )}
      </button>
      <pre><code>{text}</code></pre>
    </div>
  )
}

const components = {
  pre: ({ children }) => children,
  code: ({ className, children }) =>
    /language-/.test(className || '') || String(children).includes('\n')
      ? <Code>{children}</Code>
      : <code className="inline">{children}</code>,
}

// Generic lesson viewer: used for the Dart and Flutter tabs.
export default function TopicView({ topics, prefix, subject, blurb, progress, setProgress, current, setCurrent }) {
  const topic = topics.find((t) => t.id === current) ?? topics[0]
  const key = `${prefix}-${topic.id}`
  const entry = progress[key] || {}
  const status = statusOf(entry)
  const update = (patch) => setProgress((s) => ({ ...s, [key]: { ...s[key], ...patch } }))

  return (
    <>
      <nav className="list">
        <header>
          <h2>{subject}</h2>
          <p>{blurb}</p>
        </header>
        <ol>
          {topics.map((t) => {
            const st = statusOf(progress[`${prefix}-${t.id}`])
            return (
              <li key={t.id}>
                <button className={`${t.id === topic.id ? 'on' : ''} ${st}`} onClick={() => setCurrent(t.id)}>
                  <b>{String(t.id).padStart(2, '0')}</b>
                  <span>{t.title}</span>
                  <em>{st === 'todo' ? '' : ICON[st]}</em>
                </button>
              </li>
            )
          })}
          <li className="count">More topics coming — send the next one.</li>
        </ol>
      </nav>

      <main className="work lesson">
        <div className="head">
          <div>
            <small>{subject} · Topic {topic.id}</small>
            <h2>{topic.title}</h2>
          </div>
          <div className="status" role="radiogroup" aria-label="Status">
            {STATUSES.map((st) => (
              <button
                key={st.id}
                role="radio"
                aria-checked={status === st.id}
                className={`${st.id} ${status === st.id ? 'on' : ''}`}
                onClick={() => update({ status: st.id, done: undefined })}
              >
                <i>{st.icon}</i> {st.label}
              </button>
            ))}
          </div>
        </div>

        <article className="md">
          <Markdown remarkPlugins={[remarkGfm]} components={components}>{topic.md}</Markdown>
        </article>

        <label className="notes lessonnotes">
          <small>My notes</small>
          <textarea spellCheck="false" value={entry.notes ?? ''} onChange={(e) => update({ notes: e.target.value })} placeholder="Write what you understood, doubts, things to revise..." />
        </label>
        <div className="actions">
          <a className="btn primary" href="https://dartpad.dev" target="_blank" rel="noreferrer">Open DartPad ↗</a>
        </div>
      </main>
    </>
  )
}
