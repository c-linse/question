import { useRef, useEffect } from 'react'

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

export default function DateScreen({ onYes }) {
  const noRef = useRef(null)

  const escape = () => {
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
      // Pin it in place first so the slide transition starts from the current spot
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
