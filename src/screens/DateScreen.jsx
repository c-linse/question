import { useRef, useEffect, useState } from 'react'

function Eyes() {
  const eye1Ref = useRef(null)
  const eye2Ref = useRef(null)

  useEffect(() => {
    const moveEyes = (clientX, clientY) => {
      [eye1Ref, eye2Ref].forEach(ref => {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const angle = Math.atan2(clientY - cy, clientX - cx)
        const dist = rect.width * 0.22
        const pupil = ref.current.querySelector('.pupil')
        pupil.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`
      })
    }

    const onMouseMove = (e) => moveEyes(e.clientX, e.clientY)
    const onTouchMove = (e) => {
      const t = e.touches[0]
      moveEyes(t.clientX, t.clientY)
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [])

  return (
    <div className="eyes">
      <div className="eye" ref={eye1Ref}>
        <div className="pupil" />
      </div>
      <div className="eye" ref={eye2Ref}>
        <div className="pupil" />
      </div>
    </div>
  )
}

const YES_LABELS = [
  'Yes! 🏁',
  'Of course! 💖',
  'JUST SAY YES 🏅',
  'FOR THE LOVE OF 💖',
]

export default function DateScreen({ onYes }) {
  const noRef = useRef(null)
  const [escapeCount, setEscapeCount] = useState(0)

  const surrendered = escapeCount >= 10

  useEffect(() => {
    const btn = noRef.current
    if (!btn || !surrendered) return
    btn.style.position = ''
    btn.style.left = ''
    btn.style.top = ''
    btn.style.zIndex = ''
    btn.style.transition = ''
  }, [surrendered])

  const yesLabel = YES_LABELS[Math.min(Math.floor(escapeCount / 3), YES_LABELS.length - 1)]
  const yesScale = 1 + Math.min(escapeCount * 0.03, 0.15)

  const escape = () => {
    if (surrendered) return
    setEscapeCount(c => c + 1)

    const btn = noRef.current
    if (!btn) return
    const pad = 16

    const moveToRandom = () => {
      const rect = btn.getBoundingClientRect()
      const w = rect.width || 90
      const h = rect.height || 48
      const x = pad + Math.random() * Math.max(0, window.innerWidth - w - pad * 2)
      const y = pad + Math.random() * Math.max(0, window.innerHeight - h - pad * 2)
      btn.style.left = `${x}px`
      btn.style.top = `${y}px`
    }

    if (btn.style.position !== 'fixed') {
      const rect = btn.getBoundingClientRect()
      btn.style.position = 'fixed'
      btn.style.left = `${rect.left}px`
      btn.style.top = `${rect.top}px`
      btn.style.zIndex = '9999'
      btn.style.transition = 'left 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), top 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)'
      // Two rAFs ensure the fixed position is painted before we animate
      requestAnimationFrame(() => requestAnimationFrame(moveToRandom))
    } else {
      moveToRandom()
    }
  }

  return (
    <div className="card">
      <Eyes />
      <h1 className="card-title">Meet me at the finish line?</h1>
      <p className="card-subtitle">
        This Saturday I have my competition. Whatever the result, the best part
        of my day will be seeing you afterwards 🏅
      </p>
      <div className="btn-row">
        <button
          className="btn btn-yes"
          onClick={onYes}
          style={{ transform: `scale(${yesScale})` }}
        >
          {yesLabel}
        </button>
        <button
          ref={noRef}
          className={`btn ${surrendered ? 'btn-no-surrender' : 'btn-no-escape'}`}
          onMouseEnter={surrendered ? undefined : escape}
          onTouchStart={surrendered ? undefined : escape}
          onClick={surrendered ? onYes : escape}
          aria-label={surrendered ? 'Okay fine, yes' : 'No (if you can catch it)'}
        >
          {surrendered ? '...okay fine 😒' : 'No'}
        </button>
      </div>
    </div>
  )
}
