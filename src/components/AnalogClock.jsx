import { useTime } from '../hooks/useTime'
import '../styles/AnalogClock.css'

function AnalogClock() {
  const now = useTime()

  const seconds = now.getSeconds()
  const minutes = now.getMinutes()
  const hours = now.getHours()

  const secondDeg = seconds * 6
  const minuteDeg = minutes * 6 + seconds * 0.1
  const hourDeg = (hours % 12) * 30 + minutes * 0.5

  // Generate tick marks (60 total, every 5th is longer for hours)
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const angle = (i * 6) * (Math.PI / 180)
    const isHourTick = i % 5 === 0
    const startRadius = isHourTick ? 80 : 85
    const endRadius = 95

    const x1 = 100 + startRadius * Math.sin(angle)
    const y1 = 100 - startRadius * Math.cos(angle)
    const x2 = 100 + endRadius * Math.sin(angle)
    const y2 = 100 - endRadius * Math.cos(angle)

    return (
      <line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={isHourTick ? 'var(--text-primary)' : 'var(--text-secondary)'}
        strokeWidth={isHourTick ? 2 : 1}
      />
    )
  })

  return (
    <div className="analog-clock">
      <svg viewBox="0 0 200 200" className="clock-svg">
        {/* Clock face */}
        <circle
          cx="100"
          cy="100"
          r="95"
          fill="var(--glass-bg)"
          stroke="var(--glass-border)"
          strokeWidth="2"
        />

        {/* Tick marks */}
        {ticks}

        {/* Hour hand */}
        <line
          x1="100"
          y1="100"
          x2="100"
          y2="55"
          stroke="var(--text-primary)"
          strokeWidth="4"
          strokeLinecap="round"
          transform={`rotate(${hourDeg} 100 100)`}
        />

        {/* Minute hand */}
        <line
          x1="100"
          y1="100"
          x2="100"
          y2="30"
          stroke="var(--text-primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          transform={`rotate(${minuteDeg} 100 100)`}
        />

        {/* Second hand */}
        <line
          x1="100"
          y1="100"
          x2="100"
          y2="20"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeLinecap="round"
          transform={`rotate(${secondDeg} 100 100)`}
        />

        {/* Center dot */}
        <circle cx="100" cy="100" r="4" fill="var(--text-primary)" />
      </svg>
    </div>
  )
}

export default AnalogClock
