import { AGENTS } from '../data'

export default function Landing({ onStart }) {
  return (
    <div className="bg-grid">
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass card-border text-xs font-semibold text-cyan mb-8 animate-fadeUp">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulseGlow" />
          AI × EXECUTIVE BOARDROOM × STARTUP INTELLIGENCE
        </div>

        <h1
          className="text-5xl md:text-7xl font-black tracking-tight text-white mb-6 animate-fadeUp"
          style={{ animationDelay: '80ms' }}
        >
          YOUR AI
          <br />
          <span className="bg-gradient-to-r from-cyan via-blue to-violet bg-clip-text text-transparent text-glow">
            EXECUTIVE BOARD
          </span>
        </h1>

        <p
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-fadeUp"
          style={{ animationDelay: '160ms' }}
        >
          Don't just ask AI what to do.
          <br />
          Let your AI board debate it and show what happens next.
        </p>

        <button
          onClick={onStart}
          className="animate-fadeUp inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-bold bg-gradient-to-r from-cyan to-violet text-black hover:shadow-glow hover:scale-105 transition-all"
          style={{ animationDelay: '240ms' }}
        >
          Convene the Board →
        </button>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-28">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {AGENTS.map((agent, i) => (
            <div
              key={agent.key}
              className="glass card-border rounded-2xl p-5 flex flex-col items-center text-center gap-2 float-glow hover:-translate-y-2 transition-transform duration-300"
              style={{
                animationDelay: `${i * 250}ms`,
                animationDuration: `${4 + i * 0.4}s`,
                boxShadow: `0 0 30px -10px ${agent.color}55`,
                borderColor: `${agent.color}33`,
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                style={{ background: `${agent.color}1a`, border: `1px solid ${agent.color}55` }}
              >
                {agent.emoji}
              </div>
              <div className="font-extrabold text-sm text-white tracking-wide">{agent.name}</div>
              <div className="text-[11px] text-gray-500">{agent.role}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
