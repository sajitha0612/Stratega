export default function Nav({ onNavigate }) {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => onNavigate('landing')}
          className="text-xl font-black tracking-tight text-white text-glow"
        >
          STRATEGA <span className="text-cyan">AI</span>
        </button>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <button onClick={() => onNavigate('landing')} className="hover:text-white transition-colors">
            Dashboard
          </button>
          <button onClick={() => onNavigate('boardroom')} className="hover:text-white transition-colors">
            Boardroom
          </button>
          <button onClick={() => onNavigate('simulation')} className="hover:text-white transition-colors">
            Simulations
          </button>
        </div>

        <button
          onClick={() => onNavigate('input')}
          className="rounded-full px-5 py-2 text-sm font-semibold bg-gradient-to-r from-cyan to-violet text-black hover:shadow-glow transition-shadow"
        >
          Enter Boardroom →
        </button>
      </div>
    </nav>
  )
}
