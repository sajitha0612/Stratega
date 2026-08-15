import { useState } from 'react'
import { QUICK_DECISIONS } from '../data'

export default function DecisionInput({ onSubmit }) {
  const [decision, setDecision] = useState('Should we increase our marketing budget by ₹10L?')
  const [revenue, setRevenue] = useState('₹50L/month')
  const [runway, setRunway] = useState('12 months')
  const [budget, setBudget] = useState('₹20L')

  function handleSubmit() {
    if (!decision.trim()) return
    onSubmit({ decision, revenue, runway, budget })
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <div className="text-center mb-10 animate-fadeUp">
        <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
          WHAT DECISION ARE YOU <span className="text-cyan text-glow">FACING?</span>
        </h2>
        <p className="text-gray-500">Describe the decision — your board will analyze it from every angle.</p>
      </div>

      <div className="glass card-border rounded-2xl p-6 mb-6 animate-fadeUp" style={{ animationDelay: '80ms' }}>
        <textarea
          value={decision}
          onChange={(e) => setDecision(e.target.value)}
          rows={3}
          placeholder="Should we increase our marketing budget by ₹10L?"
          className="w-full bg-transparent text-lg text-white placeholder-gray-600 outline-none resize-none"
        />
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6 animate-fadeUp" style={{ animationDelay: '140ms' }}>
        <Field label="Revenue" value={revenue} onChange={setRevenue} />
        <Field label="Runway" value={runway} onChange={setRunway} />
        <Field label="Budget" value={budget} onChange={setBudget} />
      </div>

      <button
        onClick={handleSubmit}
        className="w-full rounded-xl py-4 text-base font-bold bg-gradient-to-r from-cyan to-violet text-black hover:shadow-glow hover:scale-[1.01] transition-all mb-8 animate-fadeUp"
        style={{ animationDelay: '200ms' }}
      >
        START BOARDROOM
      </button>

      <div className="animate-fadeUp" style={{ animationDelay: '260ms' }}>
        <div className="text-xs font-semibold text-gray-500 mb-3 tracking-widest text-center">
          OR TRY A QUICK DEMO DECISION
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          {QUICK_DECISIONS.map((d) => (
            <button
              key={d}
              onClick={() => setDecision(d)}
              className="px-4 py-2 rounded-full text-sm glass card-border text-gray-300 hover:text-white hover:border-cyan/50 transition-colors"
            >
              {d}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function Field({ label, value, onChange }) {
  return (
    <div className="glass card-border rounded-xl p-3">
      <label className="text-[10px] font-bold text-gray-500 tracking-widest">{label.toUpperCase()}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent text-sm font-semibold text-white outline-none mt-1"
      />
    </div>
  )
}
