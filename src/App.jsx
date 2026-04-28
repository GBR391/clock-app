import { useState } from 'react'
import './App.css'
import TabNav from './components/TabNav'
import AnalogClock from './components/AnalogClock'
import DigitalClock from './components/DigitalClock'
import Stopwatch from './components/Stopwatch'
import CountdownTimer from './components/CountdownTimer'

function App() {
  const [activeTab, setActiveTab] = useState('digital')

  // Lift stopwatch state to survive tab switches
  const [stopwatchState, setStopwatchState] = useState({
    isRunning: false,
    elapsed: 0,
    laps: [],
    lapStart: 0,
  })

  // Lift timer state to survive tab switches
  const [timerState, setTimerState] = useState({
    inputHours: '',
    inputMinutes: '',
    inputSeconds: '',
    totalMs: 0,
    remaining: 0,
    isRunning: false,
    isComplete: false,
  })

  return (
    <div className="app-container">
      <div className="backdrop"></div>
      <div className="glass-card main-card">
        <TabNav activeTab={activeTab} onTabChange={setActiveTab} />
        <div className="tab-content">
          {activeTab === 'analog' && <AnalogClock />}
          {activeTab === 'digital' && <DigitalClock />}
          {activeTab === 'stopwatch' && (
            <Stopwatch state={stopwatchState} setState={setStopwatchState} />
          )}
          {activeTab === 'timer' && (
            <CountdownTimer state={timerState} setState={setTimerState} />
          )}
        </div>
      </div>
    </div>
  )
}

export default App
