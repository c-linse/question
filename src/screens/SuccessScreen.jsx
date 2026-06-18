import { useState, useEffect } from 'react'

const CONFETTI_EMOJIS = ['🎉', '🌸', '💜', '✨', '🎊', '💖']

function Confetti() {
  const [pieces] = useState(() =>
    Array.from({ length: 24 }, (_, i) => ({
      id: i,
      emoji: CONFETTI_EMOJIS[i % CONFETTI_EMOJIS.length],
      left: Math.random() * 100,
      delay: Math.random() * 1.5,
      size: 1.2 + Math.random() * 1.0,
    }))
  )
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 3500)
    return () => clearTimeout(t)
  }, [])

  if (!visible) return null

  return (
    <div className="confetti-container" aria-hidden="true">
      {pieces.map(p => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            fontSize: `${p.size}rem`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  )
}

export default function SuccessScreen() {
  return (
    <div className="card">
      <Confetti />
      <span className="card-emoji">🎉</span>
      <h1 className="card-title">Yay! Can't wait!</h1>
      <p className="card-subtitle">Here's what I have planned for us ✨</p>

      <div className="date-details">
        <div className="date-detail-row">
          <span className="date-detail-icon">📅</span>
          <span>Saturday evening</span>
        </div>
        <div className="date-detail-row">
          <span className="date-detail-icon">📍</span>
          <span>Biel/Bienne, L'Osteria</span>
        </div>
        <div className="date-detail-row">
          <span className="date-detail-icon">🕖</span>
          <span>17:30</span>
        </div>
        <div className="date-detail-row">
          <span className="date-detail-icon">🌹</span>
          <span>Pizza + walk through Biel</span>
        </div>
      </div>

      <p className="date-signature">— Christoph 💜</p>
    </div>
  )
}
