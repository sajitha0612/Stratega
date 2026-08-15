import CountUp from '../components/CountUp'

export default function Verdict({ scenario, onAccept, onRestart }) {
  const { verdict } = scenario

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="text-center mb-10 animate-fadeUp">
        <div className="text-xs font-bold tracking-widest text-cyan mb-3">BOARD VERDICT</div>
        <h2 className="text-3xl md:text-5xl font-black text-white mb-4 text-glow">
          {verdict.headline}
        </h2>
        <div className="inline-flex items-center gap-2 text-2xl font-black bg-gradient-to-r from-cyan to-violet bg-clip-text text-transparent">
          <CountUp value={verdict.confidence} suffix="% Confidence" showSign={false} />
        </div>
      </div>

      <div
        className="glass card-border rounded-2xl p-6 mb-8 text-center animate-fadeUp"
        style={{ boxShadow: '0 0 50px -18px rgba(34,211,238,0.4)' }}
      >
        <p className="text-lg text-white font-medium leading-relaxed">{verdict.recommendation}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <VerdictCard label="KEY OPPORTUNITY" text={verdict.opportunity} color="#22d3ee" icon="✨" />
        <VerdictCard label="BIGGEST RISK" text={verdict.risk} color="#f87171" icon="⚠️" />
        <VerdictCard label="RECOMMENDED ACTION" text={verdict.action} color="#34d399" icon="🎯" />
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeUp">
        <button
          onClick={onAccept}
          className="rounded-full px-8 py-4 text-base font-bold bg-gradient-to-r from-cyan to-violet text-black hover:shadow-glow hover:scale-105 transition-all"
        >
          Accept Recommendation
        </button>
        <button
          onClick={onRestart}
          className="rounded-full px-8 py-4 text-base font-bold glass card-border text-white hover:border-cyan/50 transition-colors"
        >
          Run Another Scenario
        </button>
      </div>
    </div>
  )
}

function VerdictCard({ label, text, color, icon }) {
  return (
    <div className="glass card-border rounded-2xl p-5 text-left" style={{ borderColor: `${color}33` }}>
      <div className="text-xl mb-2">{icon}</div>
      <div className="text-[10px] font-bold tracking-widest mb-2" style={{ color }}>
        {label}
      </div>
      <p className="text-sm text-gray-300 font-medium">{text}</p>
    </div>
  )
}
