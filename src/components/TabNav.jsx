import '../styles/TabNav.css'

function TabNav({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'analog', label: 'Analog' },
    { id: 'digital', label: 'Digital' },
    { id: 'stopwatch', label: 'Stopwatch' },
    { id: 'timer', label: 'Timer' },
  ]

  return (
    <div className="tab-nav">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export default TabNav
