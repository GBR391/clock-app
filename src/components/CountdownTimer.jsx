import { useRef, useEffect } from 'react'
import '../styles/CountdownTimer.css'

function CountdownTimer({ state, setState }) {
  const intervalRef = useRef(null)

  const handleSetTime = () => {
    const h = parseInt(state.inputHours) || 0
    const m = parseInt(state.inputMinutes) || 0
    const s = parseInt(state.inputSeconds) || 0

    const totalMs = (h * 3600 + m * 60 + s) * 1000

    if (totalMs > 0) {
      setState((prev) => ({
        ...prev,
        totalMs,
        remaining: totalMs,
        isRunning: false,
        isComplete: false,
      }))
    }
  }

  const handleStart = () => {
    if (state.totalMs > 0 && !state.isRunning) {
      setState((prev) => ({ ...prev, isRunning: true }))
    }
  }

  const handleStop = () => {
    setState((prev) => ({ ...prev, isRunning: false }))
  }

  const handleReset = () => {
    setState((prev) => ({
      ...prev,
      isRunning: false,
      remaining: prev.totalMs,
      isComplete: false,
    }))
  }

  const handleEdit = () => {
    setState((prev) => ({
      ...prev,
      isRunning: false,
      totalMs: 0,
      remaining: 0,
    }))
  }

  // Countdown interval
  useEffect(() => {
    if (state.isRunning && state.remaining > 0) {
      intervalRef.current = setInterval(() => {
        setState((prev) => {
          const newRemaining = prev.remaining - 100

          if (newRemaining <= 0) {
            clearInterval(intervalRef.current)
            return {
              ...prev,
              remaining: 0,
              isRunning: false,
              isComplete: true,
            }
          }

          return { ...prev, remaining: newRemaining }
        })
      }, 100)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [state.isRunning, state.remaining])

  const formatMs = (ms) => {
    const totalSeconds = Math.floor(ms / 1000)
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }

  const handleInputChange = (field, value) => {
    const num = value === '' ? '' : Math.min(parseInt(value) || 0, field === 'inputHours' ? 99 : 59)
    setState((prev) => ({
      ...prev,
      [field]: num === 0 && value === '' ? '' : String(num),
    }))
  }

  // If timer is set and not editing
  if (state.totalMs > 0) {
    return (
      <div
        className={`countdown-timer ${state.isComplete ? 'complete' : ''}`}
      >
        <div className="display">{formatMs(state.remaining)}</div>

        <div className="controls">
          {!state.isRunning ? (
            <>
              <button onClick={handleStart}>Start</button>
              <button onClick={handleReset}>Reset</button>
            </>
          ) : (
            <button onClick={handleStop}>Stop</button>
          )}
          <button onClick={handleEdit}>Edit</button>
        </div>

        {state.isComplete && <div className="complete-message">Time's up!</div>}
      </div>
    )
  }

  // Input form
  return (
    <div className="countdown-timer">
      <div className="input-form">
        <div className="input-group">
          <label>Hours</label>
          <input
            type="number"
            min="0"
            max="99"
            value={state.inputHours}
            onChange={(e) => handleInputChange('inputHours', e.target.value)}
            placeholder="0"
          />
        </div>
        <div className="input-group">
          <label>Minutes</label>
          <input
            type="number"
            min="0"
            max="59"
            value={state.inputMinutes}
            onChange={(e) => handleInputChange('inputMinutes', e.target.value)}
            placeholder="0"
          />
        </div>
        <div className="input-group">
          <label>Seconds</label>
          <input
            type="number"
            min="0"
            max="59"
            value={state.inputSeconds}
            onChange={(e) => handleInputChange('inputSeconds', e.target.value)}
            placeholder="0"
          />
        </div>
      </div>
      <button
        className="set-button"
        onClick={handleSetTime}
        disabled={
          !state.inputHours &&
          !state.inputMinutes &&
          !state.inputSeconds
        }
      >
        Set
      </button>
    </div>
  )
}

export default CountdownTimer
