import { useState } from 'react'
import { useTime } from '../hooks/useTime'
import '../styles/DigitalClock.css'

function DigitalClock() {
  const [is24h, setIs24h] = useState(false)
  const now = useTime()

  const hours = now.getHours()
  const minutes = now.getMinutes()
  const seconds = now.getSeconds()

  const displayHours = is24h ? hours : (hours % 12 || 12)
  const ampm = is24h ? '' : hours >= 12 ? 'PM' : 'AM'

  const pad = (n) => String(n).padStart(2, '0')

  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="digital-clock">
      <div className="time-display">
        <span className="time">
          {pad(displayHours)}:{pad(minutes)}:{pad(seconds)}
        </span>
        {!is24h && <span className="ampm">{ampm}</span>}
      </div>
      <div className="date-display">{dateStr}</div>
      <button className="format-toggle" onClick={() => setIs24h(!is24h)}>
        {is24h ? '12h' : '24h'}
      </button>
    </div>
  )
}

export default DigitalClock
