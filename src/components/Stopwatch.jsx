import { useRef, useEffect } from 'react'
import '../styles/Stopwatch.css'

function Stopwatch({ state, setState }) {
  const intervalRef = useRef(null)
  const startRef = useRef(null)

  // Start stopwatch
  const handleStart = () => {
    if (!state.isRunning) {
      startRef.current = Date.now() - state.elapsed
      setState((prev) => ({ ...prev, isRunning: true }))
    }
  }

  // Stop stopwatch
  const handleStop = () => {
    setState((prev) => ({ ...prev, isRunning: false }))
  }

  // Record lap
  const handleLap = () => {
    if (state.isRunning) {
      const lapTime = state.elapsed - state.lapStart
      const newLaps = [
        ...state.laps,
        { split: lapTime, cumulative: state.elapsed },
      ]
      setState((prev) => ({
        ...prev,
        laps: newLaps,
        lapStart: state.elapsed,
      }))
    }
  }

  // Reset stopwatch
  const handleReset = () => {
    setState({
      isRunning: false,
      elapsed: 0,
      laps: [],
      lapStart: 0,
    })
  }

  // Interval for elapsed time
  useEffect(() => {
    if (state.isRunning) {
      intervalRef.current = setInterval(() => {
        setState((prev) => ({
          ...prev,
          elapsed: Date.now() - startRef.current,
        }))
      }, 10)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [state.isRunning])

  const formatMs = (ms) => {
    const totalSeconds = Math.floor(ms / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    const centiseconds = Math.floor((ms % 1000) / 10)

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`
  }

  return (
    <div className="stopwatch">
      <div className="display">{formatMs(state.elapsed)}</div>

      <div className="controls">
        {!state.isRunning ? (
          <>
            <button onClick={handleStart}>Start</button>
            <button onClick={handleReset} disabled={state.elapsed === 0}>
              Reset
            </button>
          </>
        ) : (
          <>
            <button onClick={handleStop}>Stop</button>
            <button onClick={handleLap}>Lap</button>
          </>
        )}
      </div>

      {state.laps.length > 0 && (
        <div className="laps">
          <h3>Laps</h3>
          <div className="lap-list">
            {state.laps.map((lap, i) => (
              <div key={i} className="lap-item">
                <span className="lap-number">Lap {i + 1}</span>
                <span className="lap-split">{formatMs(lap.split)}</span>
                <span className="lap-cumulative">{formatMs(lap.cumulative)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Stopwatch
