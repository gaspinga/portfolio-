import { useMemo, useState } from 'react'
import SectionTitle from './SectionTitle'

function ProjectsSection({ tabs, content, theme }) {
  const [activeTab, setActiveTab] = useState(tabs[0].id)
  const isDark = theme === 'dark'

  const activeContent = useMemo(() => content[activeTab] ?? [], [activeTab, content])

  return (
    <section id="proyectos" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          title="Perfil Profesional"
          theme={theme}
        />

        <div className="mb-8 flex flex-wrap gap-3">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? isDark
                      ? 'bg-sky-500 text-slate-950 shadow-[0_14px_30px_-18px_rgba(56,189,248,0.7)]'
                      : 'bg-slate-900 text-white shadow-sm'
                    : isDark
                      ? 'bg-slate-900/70 text-slate-300 ring-1 ring-slate-700/80 backdrop-blur-sm hover:bg-slate-800 hover:text-slate-100'
                      : 'bg-white/75 text-black ring-1 ring-white/80 backdrop-blur-sm hover:bg-white hover:text-black'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {activeTab === 'proyectos' ? (
          <div className="grid gap-5 md:grid-cols-2">
            {activeContent.map((item) => (
              <article
                key={`${item.title}-${item.company}`}
                className={`rounded-[1.75rem] border p-6 shadow-[0_20px_55px_-38px_rgba(15,23,42,0.45)] backdrop-blur-sm transition-colors duration-500 sm:p-8 ${
                  isDark
                    ? 'border-slate-700/80 bg-slate-900/72 shadow-[0_24px_70px_-40px_rgba(2,6,23,0.75)]'
                    : 'border-white/75 bg-white/72'
                }`}
              >
                <div
                  className={`mb-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                    isDark ? 'bg-sky-500/15 text-sky-200 ring-1 ring-sky-400/20' : 'bg-sky-100/80 text-sky-800'
                  }`}
                >
                  {item.period}
                </div>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className={`text-xl font-semibold sm:text-2xl ${isDark ? 'text-slate-50' : 'text-slate-900'}`}>
                      {item.title}
                    </h3>
                    <p className={`text-sm font-medium ${isDark ? 'text-sky-200' : 'text-slate-500'}`}>{item.company}</p>
                  </div>
                  <ul className="space-y-3">
                    {item.bullets?.map((bullet) => (
                      <li
                        key={bullet}
                        className={`flex items-start gap-3 text-sm leading-7 sm:text-base ${
                          isDark ? 'text-slate-300' : 'text-black'
                        }`}
                      >
                        <span
                          className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${isDark ? 'bg-sky-400' : 'bg-slate-400'}`}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        ) : null}

        {activeTab === 'disenos' ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {activeContent.map((item) => (
              <div key={item.title} className="overflow-hidden rounded-[1rem]">
                {item.mediaType === 'video' ? (
                  <video
                    src={item.src}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    className="aspect-[0.92/1] w-full object-cover"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt ?? item.title}
                    className="aspect-[0.92/1] w-full object-cover"
                    loading="lazy"
                  />
                )}
              </div>
            ))}
          </div>
        ) : null}

        {activeTab === 'estudios' ? (
          <div className="grid gap-5 lg:grid-cols-3">
            {activeContent.map((item) => (
              <article
                key={item.title}
                className={`rounded-[1.75rem] border p-6 shadow-[0_20px_55px_-38px_rgba(15,23,42,0.45)] backdrop-blur-sm transition-colors duration-500 ${
                  isDark
                    ? 'border-slate-700/80 bg-slate-900/72 shadow-[0_24px_70px_-40px_rgba(2,6,23,0.75)]'
                    : 'border-white/75 bg-white/72'
                }`}
              >
                <div
                  className={`mb-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                    isDark ? 'bg-sky-500/15 text-sky-200 ring-1 ring-sky-400/20' : 'bg-sky-100/80 text-sky-800'
                  }`}
                >
                  {item.period}
                </div>
                <div className="space-y-3">
                  <h3 className={`text-xl font-semibold ${isDark ? 'text-slate-50' : 'text-slate-900'}`}>{item.title}</h3>
                  <p className={`text-sm leading-7 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}

export default ProjectsSection
