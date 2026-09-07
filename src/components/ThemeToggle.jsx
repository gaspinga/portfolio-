function ThemeToggle({ theme, onToggle, fullWidth = false }) {
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Cambiar a modo ${isDark ? 'claro' : 'oscuro'}`}
      aria-pressed={isDark}
      className={`group relative inline-flex items-center gap-3 rounded-full border px-2 py-2 shadow-[0_16px_35px_-18px_rgba(15,23,42,0.45)] transition-all duration-300 hover:scale-[1.01] ${
        fullWidth ? 'w-full justify-between' : 'justify-between'
      } ${
        isDark
          ? 'border-sky-400/30 bg-[linear-gradient(135deg,rgba(14,165,233,0.18),rgba(15,23,42,0.92))] text-slate-50'
          : 'border-slate-300/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(226,232,240,0.95))] text-slate-900'
      }`}
    >
      <span
        className={`relative flex h-14 w-[9.5rem] items-center rounded-full px-4 ${
          isDark ? 'bg-slate-950/65' : 'bg-white/80'
        }`}
      >
        <span
          className={`absolute top-1.5 h-11 w-[4rem] rounded-full shadow-lg transition-transform duration-300 ${
            isDark
              ? 'translate-x-[4.55rem] bg-sky-400 shadow-[0_12px_25px_-14px_rgba(56,189,248,0.8)]'
              : 'translate-x-0 bg-slate-900 shadow-[0_12px_25px_-14px_rgba(15,23,42,0.65)]'
          }`}
        />

        <span className="relative z-10 grid w-full grid-cols-2 text-[0.68rem] font-bold uppercase tracking-[0.12em]">
          <span className={`flex items-center justify-center ${isDark ? 'text-slate-500' : 'text-white'}`}>
            Claro
          </span>
          <span className={`flex items-center justify-center pl-7 ${isDark ? 'text-slate-950' : 'text-slate-500'}`}>
            Oscuro
          </span>
        </span>
      </span>
    </button>
  )
}

export default ThemeToggle
