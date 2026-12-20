import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

const NAV_LINKS = [
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header className={`navbar ${scrolled || menuOpen ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          className="navbar__logo"
          href="https://wutheringwaves.fandom.com/wiki/Chisa"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="chisa wiki"
        >
          <span className="navbar__bracket">[</span>
          chisa
          <span className="navbar__bracket">]</span>
        </a>

        <nav aria-label="Primary">
          <ul className="navbar__links">
            {NAV_LINKS.map(({ id, label }) => {
              const isActive = active === id
              return (
                <li key={id}>
                  <button
                    type="button"
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => scrollTo(id)}
                  >
                    {label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
        >
          {menuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="navbar__mobile" aria-label="Mobile">
          <div className="container navbar__mobile-inner">
            {NAV_LINKS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className={`navbar__mobile-link ${active === id ? 'navbar__mobile-link--active' : ''}`}
                onClick={() => scrollTo(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
