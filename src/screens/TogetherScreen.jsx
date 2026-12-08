import useNow, { splitDuration } from '../hooks/useNow'
import { FIRST_DATE } from '../dateConfig'

const MOMENTS = [
  { icon: '🍕', when: '20 June', text: 'First date, first wonderful pizza' },
  { icon: '💜', when: 'Since then', text: 'You, me, us' },
  { icon: '🏁', when: '12 December', text: 'Exactly 25 weeks later: back where it started' },
]

export default function TogetherScreen({ onNext }) {
  const now = useNow()
  const { days, hours, minutes, seconds } = splitDuration(now - FIRST_DATE)

  const units = [
    ['days', days],
    ['hours', hours],
    ['min', minutes],
    ['sec', seconds],
  ]

  return (
    <div className="card">
      <span className="card-emoji">⏳</span>
      <h1 className="card-title">Look how far we've come</h1>
      <p className="card-subtitle">Time since our first date, one Saturday in Biel:</p>

      <div className="counter" role="timer" aria-live="off">
        {units.map(([label, value]) => (
          <div className="counter-cell" key={label}>
            <span className="counter-value">{String(value).padStart(2, '0')}</span>
            <span className="counter-label">{label}</span>
          </div>
        ))}
      </div>

      <ul className="timeline">
        {MOMENTS.map((m, i) => (
          <li key={i} className="timeline-row" style={{ animationDelay: `${i * 150}ms` }}>
            <span className="timeline-icon">{m.icon}</span>
            <span className="timeline-body">
              <span className="timeline-when">{m.when}</span>
              <span className="timeline-text">{m.text}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="btn-row">
        <button className="btn btn-yes" onClick={onNext}>
          And next? 💜
        </button>
      </div>
    </div>
  )
}
