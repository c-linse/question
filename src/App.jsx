import { useState } from 'react'
import './App.css'
import IdentityScreen from './screens/IdentityScreen'
import DateScreen from './screens/DateScreen'
import SuccessScreen from './screens/SuccessScreen'

const HEARTS = ['💗', '💜', '💖', '🌸', '✨', '💕']

function HeartsBackground() {
  return (
    <div className="hearts-bg" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          className="heart-float"
          style={{
            left: `${(i * 8.33) + Math.random() * 5}%`,
            animationDuration: `${6 + (i % 5) * 1.5}s`,
            animationDelay: `${(i * 0.7) % 5}s`,
            fontSize: `${1.2 + (i % 3) * 0.4}rem`,
          }}
        >
          {HEARTS[i % HEARTS.length]}
        </span>
      ))}
    </div>
  )
}

export default function App() {
  const [screen, setScreen] = useState(1)

  return (
    <div className="app">
      <HeartsBackground />
      {screen === 1 && <IdentityScreen onYes={() => setScreen(2)} />}
      {screen === 2 && <DateScreen onYes={() => setScreen(3)} />}
      {screen === 3 && <SuccessScreen />}
    </div>
  )
}
