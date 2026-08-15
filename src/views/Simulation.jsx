import { useEffect, useState } from 'react'
import CountUp from '../components/CountUp'

export default function Simulation({ scenario, onContinue }) {
  const [barsIn, setBarsIn] = useState(false)
  const { metrics, chart, riskLevel } = scenario

  useEffect(() => {
    const t = setTimeout(() => setBarsIn(true), 200)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="text-center mb-10 animate-fadeUp">
        <div className="text-xs font-bold tracking-widest text-cyan mb-3">FORWARD SIMULATION</div>
        <h2 className="text-2xl md:text-3xl font-black text-white">SIMULATED BUSINESS IMPACT</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {Object.values(metrics).map((m) => (
          <div key={m.label} className="glass card-border rounded-2xl p-6 text-center animate-fadeUp">
            <div className="text-[11px] font-bold text-gray-500 tracking-widest mb-2">{m.label}</div>
            <div
              className={`text-3xl font-black ${m.positive ? 'text-emerald-400' : 'text-rose-400'}`}
            >
              <CountUp value={m.value} decimals={Math.abs(m.value) < 10 ? 1 : 0} suffix={m.suffix} />
            </div>
          </div>
        ))}
      </div>

      <div className="glass card-border rounded-2xl p-6 mb-10 animate-fadeUp">
        <div className="text-xs font-bold text-gray-500 tracking-widest mb-6">CURRENT vs SIMULATED</div>
        <div className="flex flex-col gap-5">
          <BarRow label="Current" value={chart.current} color="#60a5fa" active={barsIn} />
          <BarRow label="Simulated" value={chart.simulated} color="#22d3ee" active={barsIn} />
        </div>
      </div>

      <div className="flex items-center justify-center gap-3 mb-10 animate-fadeUp">
        <span className="text-xs font-bold text-gray-500 tracking-widest">RISK LEVEL</span>
        <span className="text-lg">{riskLevel.emoji}</span>
        <span className="font-extrabold text-white">{riskLevel.label}</span>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onContinue}
          className="rounded-full px-8 py-4 text-base font-bold bg-gradient-to-r from-cyan to-violet text-black hover:shadow-glow hover:scale-105 transition-all"
        >
          See Board Verdict →
        </button>
      </div>
    </div>
  )
}

function BarRow({ label, value, color, active }) {
  return (
    <div>
      <div className="flex justify-between text-xs font-semibold text-gray-400 mb-1.5">
        <span>{label}</span>
        <span className="text-white">{value}</span>
      </div>
      <div className="h-3 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: active ? `${value}%` : '0%',
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            boxShadow: `0 0 16px -2px ${color}`,
          }}
        />
      </div>
    </div>
  )
}
