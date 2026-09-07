import { useEffect, useState } from 'react'

function SkillsSection({ skills, groups = [], theme }) {
  if (!skills?.length) {
    return null
  }

  const isDark = theme === 'dark'
  const [currentIndex, setCurrentIndex] = useState(0)
  const hasMultipleSkills = skills.length > 1

  useEffect(() => {
    if (!hasMultipleSkills) {
      return undefined
    }

    const intervalId = window.setInterval(() => {
      setCurrentIndex((previousIndex) => (previousIndex + 1) % skills.length)
    }, 4500)

    return () => window.clearInterval(intervalId)
  }, [currentIndex, hasMultipleSkills, skills.length])

  useEffect(() => {
    if (currentIndex > skills.length - 1) {
      setCurrentIndex(0)
    }
  }, [currentIndex, skills.length])

  const handlePrevious = () => {
    setCurrentIndex((previousIndex) => (previousIndex - 1 + skills.length) % skills.length)
  }

  const handleNext = () => {
    setCurrentIndex((previousIndex) => (previousIndex + 1) % skills.length)
  }

  const currentSkill = skills[currentIndex]
  const getSkillLogo = (skill) => (isDark && skill.darkLogo ? skill.darkLogo : skill.logo)

  return (
    <section id="habilidades" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div
          className={`mx-auto max-w-5xl rounded-[2.5rem] border px-6 py-14 shadow-[0_30px_80px_-40px_rgba(71,85,105,0.28),0_0_0_1px_rgba(255,255,255,0.35)] transition-colors duration-500 sm:px-10 sm:py-16 lg:px-16 lg:py-20 ${
            isDark
              ? 'border-slate-700/80 bg-[linear-gradient(180deg,rgba(15,23,42,0.94),rgba(30,41,59,0.92),rgba(22,37,66,0.96))] shadow-[0_30px_80px_-40px_rgba(2,6,23,0.7)]'
              : 'border-slate-200/70 bg-[linear-gradient(180deg,rgba(225,231,239,0.98),rgba(206,215,227,0.96))]'
          }`}
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2
              className={`text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.8rem] ${
                isDark ? 'text-slate-50' : 'text-slate-900'
              }`}
            >
              Habilidades
            </h2>
          </div>

          {groups.length ? (
            <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:mt-12 md:grid-cols-2 md:gap-8">
              {groups.map((group) => (
                <div
                  key={group.title}
                  className={`rounded-[1.75rem] border p-6 text-left backdrop-blur-sm transition-colors duration-500 sm:p-8 ${
                    isDark ? 'border-slate-700/80 bg-slate-900/70' : 'border-slate-200/80 bg-white/60'
                  }`}
                >
                  <h3
                    className={`text-lg font-semibold tracking-[0.01em] sm:text-xl ${
                      isDark ? 'text-slate-50' : 'text-slate-900'
                    }`}
                  >
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-3 text-sm leading-7 sm:text-base ${
                          isDark ? 'text-slate-300' : 'text-black'
                        }`}
                      >
                        <span
                          className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                            isDark ? 'bg-sky-400' : 'bg-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-12 lg:mt-16 lg:hidden">
            <div
              className={`rounded-[2rem] border p-5 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.45)] transition-colors duration-500 sm:p-7 ${
                isDark ? 'border-slate-700/80 bg-slate-950/75' : 'border-slate-200/80 bg-white/65'
              }`}
              aria-roledescription="carousel"
              aria-label="Carrusel de habilidades"
            >
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={!hasMultipleSkills}
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 disabled:cursor-not-allowed disabled:opacity-50 ${
                    isDark
                      ? 'border-slate-600/80 bg-slate-900/90 text-slate-100 hover:border-sky-400/60 hover:text-sky-200'
                      : 'border-slate-300/90 bg-white text-slate-700 hover:border-sky-500/60 hover:text-sky-700'
                  }`}
                  aria-label="Ver habilidad anterior"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
                  </svg>
                </button>

                <article
                  key={currentSkill.title}
                  className="flex flex-1 flex-col items-center justify-center text-center"
                  aria-live="polite"
                >
                  <div
                    className={`flex h-32 w-full max-w-[14rem] items-center justify-center rounded-[1.75rem] border px-6 py-5 backdrop-blur-sm transition-colors duration-500 ${
                      isDark ? 'border-slate-700/80 bg-slate-900/70' : 'border-slate-200/80 bg-slate-50/90'
                    }`}
                  >
                    <img
                      src={getSkillLogo(currentSkill)}
                      alt={currentSkill.alt}
                      className={`w-auto object-contain ${currentSkill.logoClassName ?? 'max-h-16 sm:max-h-20'}`}
                      loading="lazy"
                    />
                  </div>
                  <p className={`mt-5 text-xl font-medium tracking-[0.01em] ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                    {currentSkill.title}
                  </p>
                  <p className={`mt-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {currentIndex + 1} / {skills.length}
                  </p>
                </article>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!hasMultipleSkills}
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 disabled:cursor-not-allowed disabled:opacity-50 ${
                    isDark
                      ? 'border-slate-600/80 bg-slate-900/90 text-slate-100 hover:border-sky-400/60 hover:text-sky-200'
                      : 'border-slate-300/90 bg-white text-slate-700 hover:border-sky-500/60 hover:text-sky-700'
                  }`}
                  aria-label="Ver siguiente habilidad"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 hidden gap-10 lg:mt-16 lg:grid lg:grid-cols-3 lg:gap-12">
            {skills.map((skill) => (
              <article key={skill.title} className="flex flex-col items-center justify-center text-center">
                <div
                  className={`flex h-28 w-full max-w-[13rem] items-center justify-center rounded-[1.75rem] border px-6 py-5 backdrop-blur-sm transition-colors duration-500 sm:h-32 ${
                    isDark
                      ? 'border-slate-700/80 bg-slate-900/70'
                      : 'border-slate-200/80 bg-white/55'
                  }`}
                >
                  <img
                    src={getSkillLogo(skill)}
                    alt={skill.alt}
                    className={`w-auto object-contain ${skill.logoClassName ?? 'max-h-16 sm:max-h-20'}`}
                    loading="lazy"
                  />
                </div>
                <p className={`mt-5 text-lg font-medium tracking-[0.01em] ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                  {skill.title}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
