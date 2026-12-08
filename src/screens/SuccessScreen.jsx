import { useState, useEffect } from 'react'
import useNow, { splitDuration } from '../hooks/useNow'
import { FIRST_DATE, NEXT_DATE, SIGNATURE } from '../dateConfig'

const CONFETTI_EMOJIS = ['🎉', '🌸', '💜', '🏅', '🏁', '💖']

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

function Countdown() {
  const now = useNow()
  const left = NEXT_DATE.start - now
  if (left <= 0) return <p className="countdown">It's time! See you at the finish line 💜</p>
  const { days, hours, minutes, seconds } = splitDuration(left)
  return (
    <p className="countdown">
      Starts in{' '}
      <strong>
        {days > 0 && `${days}d `}{hours}h {String(minutes).padStart(2, '0')}m {String(seconds).padStart(2, '0')}s
      </strong>
    </p>
  )
}

// Bib number = days between our first pizza and this date
const BIB_NUMBER = Math.round((NEXT_DATE.start - FIRST_DATE) / 86400000)

export default function SuccessScreen() {
  return (
    <div className="card">
      <Confetti />
      <span className="card-emoji">🏆</span>
      <h1 className="card-title">It's a date! (again)</h1>

      <div className="bib">
        <span className="bib-label">Finish line · Bib no.</span>
        <span className="bib-number">{BIB_NUMBER}</span>
        <div className="date-details">
          <div className="date-detail-row">
            <span className="date-detail-icon">🗓️</span>
            <span>{NEXT_DATE.dayLabel}</span>
          </div>
          <div className="date-detail-row">
            <span className="date-detail-icon">🕗</span>
            <span>{NEXT_DATE.time}</span>
          </div>
          <div className="date-detail-row">
            <span className="date-detail-icon">📍</span>
            <a className="date-detail-link" href={NEXT_DATE.mapsUrl} target="_blank" rel="noopener noreferrer">
              {NEXT_DATE.place}
              <span className="date-detail-hint">{NEXT_DATE.placeHint} · Open in Maps ↗</span>
            </a>
          </div>
          <div className="date-detail-row">
            <span className="date-detail-icon">🍕</span>
            <span>{NEXT_DATE.plan}</span>
          </div>
          <div className="date-detail-row">
            <span className="date-detail-icon">💜</span>
            <span>Bib no. {BIB_NUMBER} = days since our first pizza</span>
          </div>
        </div>
      </div>

      <Countdown />

      <p className="date-signature">{SIGNATURE}</p>
    </div>
  )
}
