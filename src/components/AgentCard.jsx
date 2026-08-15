export default function AgentCard({ agent, status, response, compact = false }) {
  const { name, role, emoji, color } = agent

  return (
    <div
      className="glass card-border rounded-2xl p-5 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1"
      style={{
        boxShadow: status === 'analyzing'
          ? `0 0 30px -6px ${color}55`
          : status === 'done'
          ? `0 0 24px -8px ${color}66`
          : 'none',
        borderColor: status !== 'idle' ? `${color}55` : undefined,
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
          style={{ background: `${color}1a`, border: `1px solid ${color}55` }}
        >
          {emoji}
        </div>
        <div className="text-left">
          <div className="font-extrabold tracking-wide text-white text-sm">{name}</div>
          <div className="text-[11px] text-gray-500">{role}</div>
        </div>
      </div>

      {!compact && (
        <div className="min-h-[2.5rem] flex items-center">
          {status === 'analyzing' && (
            <div className="flex items-center gap-2 text-xs font-semibold" style={{ color }}>
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ background: color }}
                />
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: color }} />
              </span>
              ANALYZING...
            </div>
          )}
          {status === 'done' && (
            <p className="text-xs text-gray-300 leading-relaxed text-left animate-fadeUp">
              {response}
            </p>
          )}
          {status === 'idle' && (
            <div className="text-xs text-gray-600">Awaiting review</div>
          )}
        </div>
      )}

      {status === 'done' && !compact && (
        <div className="text-[10px] font-bold tracking-widest" style={{ color }}>
          REVIEW COMPLETE ✓
        </div>
      )}
    </div>
  )
}
