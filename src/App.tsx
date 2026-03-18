import { useMemo, useState } from 'react'
import './App.css'
import { DEFAULT_SCRIPT, downloadJson, parseScript } from './lib'
import type { ThemeId } from './types'

const themes: Record<ThemeId, { name: string; subtitle: string }> = {
  chat: { name: 'Chat teaser', subtitle: 'Simple messenger-style preview' },
  tweet: { name: 'Social drop', subtitle: 'Single-column launch thread vibe' },
  assistant: { name: 'AI demo', subtitle: 'Assistant-style product showcase' },
}

function App() {
  const [title, setTitle] = useState('MockupForge')
  const [script, setScript] = useState(DEFAULT_SCRIPT)
  const [theme, setTheme] = useState<ThemeId>('chat')

  const parsed = useMemo(() => {
    try {
      return { messages: parseScript(script), error: '' }
    } catch (error) {
      return {
        messages: [],
        error: error instanceof Error ? error.message : 'Failed to parse script.',
      }
    }
  }, [script])

  const handleExport = () => {
    if (parsed.error) return
    downloadJson('mockupforge-scene.json', {
      title,
      theme,
      messages: parsed.messages,
    })
  }

  return (
    <main className={`app theme-${theme}`}>
      <section className="hero">
        <div>
          <p className="eyebrow">Daily App Builder · 2026-03-18</p>
          <h1>MockupForge</h1>
          <p className="lede">
            A tiny app for turning launch copy into shareable AI/chat/social mockup previews.
          </p>
        </div>
        <div className="trend-card">
          <strong>Chosen trend</strong>
          <p>
            AI-generated social/chat mockups are getting traction across Product Hunt launches and
            creator tools because builders need fast, good-looking assets for demos and launches.
          </p>
        </div>
      </section>

      <section className="grid">
        <aside className="panel controls">
          <h2>1. Write your scene</h2>
          <label>
            Project title
            <input value={title} onChange={(event) => setTitle(event.target.value)} />
          </label>
          <label>
            Script format
            <textarea
              rows={10}
              value={script}
              onChange={(event) => setScript(event.target.value)}
            />
          </label>
          <p className="hint">Use one line per message: side|author|text</p>
          {parsed.error ? <p className="error">{parsed.error}</p> : null}

          <h2>2. Pick a style</h2>
          <div className="theme-list">
            {Object.entries(themes).map(([id, data]) => (
              <button
                key={id}
                className={theme === id ? 'theme-btn active' : 'theme-btn'}
                onClick={() => setTheme(id as ThemeId)}
              >
                <strong>{data.name}</strong>
                <span>{data.subtitle}</span>
              </button>
            ))}
          </div>

          <h2>3. Save the scene</h2>
          <button className="primary" onClick={handleExport} disabled={Boolean(parsed.error)}>
            Export JSON
          </button>
        </aside>

        <section className="panel preview-shell">
          <div className="preview-top">
            <div>
              <p className="eyebrow">Preview</p>
              <h2>{title || 'Untitled mockup'}</h2>
            </div>
            <span className="badge">{themes[theme].name}</span>
          </div>

          <div className="preview">
            {parsed.messages.map((message) => (
              <article key={message.id} className={`bubble ${message.side}`}>
                <div className="meta">
                  <strong>{message.author}</strong>
                  <span>{message.timestamp}</span>
                </div>
                <p>{message.text}</p>
              </article>
            ))}
          </div>
        </section>
      </section>

      <section className="panel notes">
        <h2>What this ships</h2>
        <ul>
          <li>Structured script parser for fast scene authoring</li>
          <li>Three visual themes for different launch contexts</li>
          <li>One-click JSON export so scenes can be reused later</li>
        </ul>
      </section>
    </main>
  )
}

export default App
