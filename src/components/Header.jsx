import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'

function Header({ items, activeSection, logo, theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false)
  const isDark = theme === 'dark'

  useEffect(() => {
    setIsOpen(false)
  }, [activeSection])

  const handleScroll = (id) => {
    const section = document.getElementById(id)

    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b shadow-[0_1px_0_rgba(148,163,184,0.18)] backdrop-blur-xl transition-colors duration-500 ${
        isDark
          ? 'border-slate-700/70 bg-slate-950/70 shadow-[0_1px_0_rgba(30,41,59,0.45)]'
          : 'border-slate-300/70 bg-white/60'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleScroll('inicio')}
          className={`text-left transition ${
            isDark ? 'hover:opacity-90' : 'hover:opacity-80'
          }`}
          aria-label="Ir al inicio"
        >
          <img src={logo} alt="Logo de Gaspar Diaz" className="h-12 w-auto sm:h-14" />
        </button>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border shadow-sm transition md:hidden ${
            isDark
              ? 'border-slate-700 bg-slate-900/90 text-slate-200 hover:border-slate-500'
              : 'border-slate-200/80 bg-white/85 text-slate-700 hover:border-slate-300'
          }`}
          aria-label="Abrir menú"
          aria-expanded={isOpen}
        >
          <span className="text-lg">☰</span>
        </button>

        <nav className="hidden items-center gap-3 md:flex">
          {items.map((item) => {
            const isActive = activeSection === item.id

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleScroll(item.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? isDark
                      ? 'bg-sky-500 text-slate-950 shadow-[0_12px_30px_-18px_rgba(56,189,248,0.65)]'
                      : 'bg-slate-900 text-white shadow-sm'
                    : isDark
                      ? 'bg-slate-900/70 text-slate-300 hover:bg-slate-800 hover:text-slate-100'
                      : 'bg-white/70 text-black hover:bg-white hover:text-black'
                }`}
              >
                {item.label}
              </button>
            )
          })}

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </nav>
      </div>

      {isOpen ? (
        <div
          className={`border-t px-4 py-4 shadow-sm backdrop-blur-xl transition-colors duration-500 md:hidden ${
            isDark ? 'border-slate-800 bg-slate-950/92' : 'border-slate-200/80 bg-white/88'
          }`}
        >
          <nav className="flex flex-col gap-2">
            {items.map((item) => {
              const isActive = activeSection === item.id

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleScroll(item.id)}
                  className={`rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                    isActive
                      ? isDark
                        ? 'bg-sky-500 text-slate-950'
                        : 'bg-slate-900 text-white'
                      : isDark
                        ? 'bg-slate-900/70 text-slate-300 hover:bg-slate-800 hover:text-slate-100'
                        : 'bg-white/70 text-black hover:bg-white hover:text-black'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}

            <div className="flex justify-center pt-2">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}

export default Header
