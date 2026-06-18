import { useState } from 'react'

const TRAITS = [
  { icon: '🔬', text: "You are a scientist who stares at things most people can't even see" },
  { icon: '🔧', text: 'You casually repair equipment that costs more than a car' },
  { icon: '🗣️', text: 'You speak 3 languages (and counting?)' },
  { icon: '🇦🇷', text: 'You are proudly Argentinian' },
  { icon: '✨', text: 'You are beautiful' },
]

export default function VerifyScreen({ onYes }) {
  const [checked, setChecked] = useState(() => TRAITS.map(() => false))

  const allChecked = checked.every(Boolean)

  const toggle = (i) => setChecked(prev => prev.map((v, j) => j === i ? !v : v))

  return (
    <div className="card">
      <span className="card-emoji">🧐</span>
      <h1 className="card-title">Just to make sure...</h1>
      <p className="card-subtitle">There are many Melis in the world. I need to verify you are the right one.</p>

      <ul className="trait-list">
        {TRAITS.map((t, i) => (
          <li
            key={i}
            className={`trait-row${checked[i] ? ' trait-row--checked' : ''}`}
            style={{ animationDelay: `${i * 100}ms` }}
            onClick={() => toggle(i)}
            role="checkbox"
            aria-checked={checked[i]}
            tabIndex={0}
            onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && toggle(i)}
          >
            <span className="trait-icon">{t.icon}</span>
            <span className="trait-text">{t.text}</span>
            <span className="trait-check" aria-hidden="true">
              {checked[i] ? '✅' : '⬜'}
            </span>
          </li>
        ))}
      </ul>

      {!allChecked && (
        <p className="verify-hint">☝️ Check everything that applies to continue</p>
      )}

      <div className="btn-row">
        <button
          className="btn btn-yes"
          onClick={allChecked ? onYes : undefined}
          disabled={!allChecked}
          aria-disabled={!allChecked}
          style={{ opacity: allChecked ? 1 : 0.35, cursor: allChecked ? 'pointer' : 'not-allowed' }}
        >
          {allChecked ? 'Yep, that\'s me! 😎' : 'Check everything first...'}
        </button>
      </div>
    </div>
  )
}
