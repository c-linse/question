import { useRef } from 'react'

export default function DateScreen({ onYes }) {
  const noRef = useRef(null)

  const escape = () => {
    const btn = noRef.current
    if (!btn) return
    const pad = 16
    const rect = btn.getBoundingClientRect()
    const w = rect.width || 90
    const h = rect.height || 48
    const x = pad + Math.random() * Math.max(0, window.innerWidth - w - pad * 2)
    const y = pad + Math.random() * Math.max(0, window.innerHeight - h - pad * 2)
    btn.style.position = 'fixed'
    btn.style.left = `${x}px`
    btn.style.top = `${y}px`
    btn.style.zIndex = '9999'
  }

  return (
    <div className="card">
      <span className="card-emoji">🥺</span>
      <h1 className="card-title">Would you like to go on another date with me?</h1>
      <div className="btn-row">
        <button className="btn btn-yes" onClick={onYes}>
          Yes! 💖
        </button>
        <button
          ref={noRef}
          className="btn btn-no-escape"
          onMouseEnter={escape}
          onTouchStart={escape}
          onClick={escape}
          aria-label="No (if you can catch it)"
        >
          No
        </button>
      </div>
    </div>
  )
}
