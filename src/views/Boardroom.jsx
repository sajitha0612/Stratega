import { useEffect, useState } from 'react'
import { AGENTS } from '../data'
import AgentCard from '../components/AgentCard'

export default function Boardroom({ decision, scenario, onContinue }) {
  const [statuses, setStatuses] = useState(
    Object.fromEntries(AGENTS.map((a) => [a.key, 'analyzing']))
  )
  const [allDone, setAllDone] = useState(false)

  useEffect(() => {
    const timers = AGENTS.map((agent, i) =>
      setTimeout(() => {
        setStatuses((prev) => ({ ...prev, [agent.key]: 'done' }))
        if (i === AGENTS.length - 1) {
          setTimeout(() => setAllDone(true), 400)
        }
      }, 700 + i * 500)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-10 animate-fadeUp">
        <div className="text-xs font-bold tracking-widest text-cyan mb-3">EXECUTIVE BOARDROOM</div>
        <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Reviewing your decision</h2>
        <p className="text-gray-400 max-w-2xl mx-auto italic">"{decision.decision}"</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-10">
        {AGENTS.map((agent) => (
          <AgentCard
            key={agent.key}
            agent={agent}
            status={statuses[agent.key]}
            response={scenario.responses[agent.key]}
          />
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={onContinue}
          disabled={!allDone}
          className={`rounded-full px-8 py-4 text-base font-bold transition-all ${
            allDone
              ? 'bg-gradient-to-r from-cyan to-violet text-black hover:shadow-glow hover:scale-105'
              : 'bg-white/5 text-gray-600 cursor-not-allowed'
          }`}
        >
          {allDone ? 'Continue to Boardroom Debate →' : 'Board is reviewing...'}
        </button>
      </div>
    </div>
  )
}
