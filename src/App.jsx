import { useState } from 'react'
import Nav from './components/Nav'
import Landing from './views/Landing'
import DecisionInput from './views/DecisionInput'
import Boardroom from './views/Boardroom'
import Debate from './views/Debate'
import Simulation from './views/Simulation'
import Verdict from './views/Verdict'
import { getScenario } from './data'

function App() {
  const [view, setView] = useState('landing')
  const [decision, setDecision] = useState(null)

  const scenario = decision ? getScenario(decision.decision) : null

  function handleNavigate(target) {
    if (target === 'boardroom' && !decision) {
      setView('input')
      return
    }
    if (target === 'simulation' && !decision) {
      setView('input')
      return
    }
    setView(target)
  }

  function handleDecisionSubmit(payload) {
    setDecision(payload)
    setView('boardroom')
  }

  function handleRestart() {
    setDecision(null)
    setView('landing')
  }

  return (
    <div className="min-h-screen bg-base">
      <Nav onNavigate={handleNavigate} />

      {view === 'landing' && <Landing onStart={() => setView('input')} />}

      {view === 'input' && <DecisionInput onSubmit={handleDecisionSubmit} />}

      {view === 'boardroom' && decision && (
        <Boardroom decision={decision} scenario={scenario} onContinue={() => setView('debate')} />
      )}

      {view === 'debate' && decision && (
        <Debate scenario={scenario} onContinue={() => setView('simulation')} />
      )}

      {view === 'simulation' && decision && (
        <Simulation scenario={scenario} onContinue={() => setView('verdict')} />
      )}

      {view === 'verdict' && decision && (
        <Verdict scenario={scenario} onAccept={() => setView('landing')} onRestart={handleRestart} />
      )}

      <footer className="text-center text-xs text-gray-600 py-8">
        STRATEGA AI — a virtual executive board prototype. All analysis is simulated.
      </footer>
    </div>
  )
}

export default App
