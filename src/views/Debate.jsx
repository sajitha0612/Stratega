import { useEffect, useState } from 'react'
import { AGENTS } from '../data'

const TAG_STYLES = {
  AGREE: { color: '#34d399', bg: 'rgba(52,211,153,0.12)' },
  CHALLENGE: { color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
  RISK: { color: '#f87171', bg: 'rgba(248,113,113,0.12)' },
  OPPORTUNITY: { color: '#22d3ee', bg: 'rgba(34,211,238,0.12)' },
}

function agentByKey(key) {
  return AGENTS.find((a) => a.key === key)
}

export default function Debate({ scenario, onContinue }) {
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (visibleCount >= scenario.debate.length) return
    const t = setTimeout(() => setVisibleCount((c) => c + 1), 650)
    return () => clearTimeout(t)
  }, [visibleCount, scenario.debate.length])

  const allShown = visibleCount >= scenario.debate.length

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="text-center mb-10 animate-fadeUp">
        <div className="text-xs font-bold tracking-widest text-violet mb-3">LIVE DELIBERATION</div>
        <h2 className="text-2xl md:text-3xl font-black text-white">BOARDROOM DEBATE</h2>
      </div>

      <div className="flex flex-col gap-4 mb-10">
        {scenario.debate.slice(0, visibleCount).map((msg, i) => {
          const agent = agentByKey(msg.agent)
          const tagStyle = TAG_STYLES[msg.tag]
          return (
            <div key={i} className="glass card-border rounded-2xl p-4 flex items-start gap-4 animate-fadeUp">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                style={{ background: `${agent.color}1a`, border: `1px solid ${agent.color}55` }}
              >
                {agent.emoji}
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-extrabold text-sm text-white">{agent.name}</span>
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide"
                    style={{ color: tagStyle.color, background: tagStyle.bg }}
                  >
                    {msg.tag}
                  </span>
                </div>
                <p className="text-gray-300 text-sm font-medium">"{msg.text}"</p>
              </div>
            </div>
          )
        })}
        {!allShown && (
          <div className="flex items-center gap-2 text-xs text-gray-500 pl-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-pulseGlow" />
            board is deliberating...
          </div>
        )}
      </div>

      <div className="flex justify-center">
        <button
          onClick={onContinue}
          disabled={!allShown}
          className={`rounded-full px-8 py-4 text-base font-bold transition-all ${
            allShown
              ? 'bg-gradient-to-r from-cyan to-violet text-black hover:shadow-glow hover:scale-105'
              : 'bg-white/5 text-gray-600 cursor-not-allowed'
          }`}
        >
          {allShown ? 'Run Business Simulation →' : 'Debate in progress...'}
        </button>
      </div>
    </div>
  )
}
