function SectionTitle({ eyebrow, title, description, align = 'left', theme = 'light' }) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  const isDark = theme === 'dark'

  return (
    <div className={`mb-10 flex flex-col gap-3 ${alignment}`}>
      {eyebrow ? (
        <span
          className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] shadow-sm ${
            isDark
              ? 'border-slate-700 bg-slate-900/75 text-sky-200'
              : 'border-slate-200 bg-white/70 text-slate-500'
          }`}
        >
          {eyebrow}
        </span>
      ) : null}
      <div className="space-y-3">
        <h2 className={`text-3xl font-semibold tracking-tight sm:text-4xl ${isDark ? 'text-slate-50' : 'text-slate-900'}`}>
          {title}
        </h2>
        {description ? (
          <p className={`max-w-2xl text-base leading-7 sm:text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {description}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export default SectionTitle
