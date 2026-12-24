import { useCallback, useState } from 'react'
import { LanguageProvider } from './i18n.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import KeyFigures from './components/KeyFigures.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Launch from './components/Launch.jsx'
import Forum from './components/Forum.jsx'
import Membership from './components/Membership.jsx'
import Governance from './components/Governance.jsx'
import Closing from './components/Closing.jsx'
import Footer from './components/Footer.jsx'
import Lightbox from './components/Lightbox.jsx'

export default function App({ lang }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [viewing, setViewing] = useState(null)
  const closeViewer = useCallback(() => setViewing(null), [])

  return (
    <LanguageProvider initialLang={lang}>
      <div className="m" id="top" style={{ '--accent': '#047857' }}>
        <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <main inert={menuOpen}>
          <Hero />
          <KeyFigures />
          <About onView={setViewing} />
          <Services onView={setViewing} />
          <Launch onView={setViewing} />
          <Forum />
          <Membership onView={setViewing} />
          <Governance onView={setViewing} />
          <Closing />
        </main>
        <Footer inert={menuOpen} />
        {viewing && <Lightbox id={viewing} onChange={setViewing} onClose={closeViewer} />}
      </div>
    </LanguageProvider>
  )
}
