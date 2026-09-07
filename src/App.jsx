import { useEffect, useMemo, useState } from 'react'
import ContactSection from './components/ContactSection'
import Header from './components/Header'
import Hero from './components/Hero'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'
import {
  heroBadges,
  heroDescription,
  heroImage,
  heroSubtitle,
  navigationItems,
  projectContent,
  projectTabs,
  siteLogo,
  skillCards,
  skillGroups,
} from './data/siteContent'

const THEME_STORAGE_KEY = 'pagina-gaspar-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') {
    return 'light'
  }

  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)

  return savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light'
}

function App() {
  const sectionIds = useMemo(() => navigationItems.map((item) => item.id), [])
  const [activeSection, setActiveSection] = useState(sectionIds[0])
  const [theme, setTheme] = useState(getInitialTheme)
  const isDark = theme === 'dark'

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visibleSection?.target?.id) {
          setActiveSection(visibleSection.target.id)
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.2, 0.35, 0.5, 0.75],
      },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [sectionIds])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  useEffect(() => {
    let favicon = document.querySelector("link[rel='icon']")

    if (!favicon) {
      favicon = document.createElement('link')
      favicon.rel = 'icon'
      document.head.appendChild(favicon)
    }

    favicon.href = siteLogo
  }, [])

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        isDark ? 'bg-slate-950/20 text-slate-100' : 'text-slate-900'
      }`}
    >
      <Header
        items={navigationItems}
        activeSection={activeSection}
        logo={siteLogo}
        theme={theme}
        onToggleTheme={() => setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))}
      />

      <main>
        <Hero subtitle={heroSubtitle} description={heroDescription} image={heroImage} theme={theme} />
        <SkillsSection skills={skillCards} groups={skillGroups} theme={theme} />
        <ProjectsSection tabs={projectTabs} content={projectContent} theme={theme} />
        <ContactSection theme={theme} />
      </main>
    </div>
  )
}

export default App
