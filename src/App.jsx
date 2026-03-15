import { useState } from 'react'
import Navbar from './components/Navbar'
import ExerciseManager from './components/ExerciseManager'
import RestTimer from './components/RestTimer'

const PLANS = [
  { id: 'A', label: 'Plan A' },
  { id: 'B', label: 'Plan B' },
  { id: 'C', label: 'Plan C' },
]

export default function App() {
  const [activePlan, setActivePlan] = useState('A')

  return (
    <div className="app">
      <Navbar />

      <nav className="plan-nav-wrapper">
        <div className="plan-tabs">
          {PLANS.map(plan => (
            <button
              key={plan.id}
              className={`plan-tab-btn ${activePlan === plan.id ? 'active' : ''}`}
              onClick={() => setActivePlan(plan.id)}
            >
              <span className="tab-label">{plan.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <main className="main">
        <ExerciseManager activePlan={activePlan} />
        <div className="section-divider" />
        <RestTimer />
      </main>

      <footer className="footer">
        GymTracker &nbsp;·&nbsp; Train Hard. Stay Consistent.
      </footer>
    </div>
  )
}
