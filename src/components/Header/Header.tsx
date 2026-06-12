import { Container } from './styles'
import { NavHashLink, HashLink } from 'react-router-hash-link'
import { useEffect, useState } from 'react'
import { profile, siteCopy } from '../../data/profile'

export function Header() {
  const [isActive, setActive] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('theme')
    const nextTheme = savedTheme === 'light' ? 'light' : 'dark'

    setTheme(nextTheme)
    document.documentElement.classList.toggle('light', nextTheme === 'light')
  }, [])

  function closeMenu() {
    setActive(false)
  }

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'

    setTheme(nextTheme)
    window.localStorage.setItem('theme', nextTheme)
    document.documentElement.classList.toggle('light', nextTheme === 'light')
  }

  return (
    <Container className="header-fixed">
      <HashLink smooth to="#home" className="logo" onClick={closeMenu}>
        <span>{'<Prachi'}</span>
        <span>{' Gupta/>'}</span>
      </HashLink>
      <nav className={isActive ? 'active' : ''}>
        <NavHashLink smooth to="#home" onClick={closeMenu}>
          {siteCopy.nav.home}
        </NavHashLink>
        <NavHashLink smooth to="#about" onClick={closeMenu}>
          {siteCopy.nav.about}
        </NavHashLink>
        <NavHashLink smooth to="#project" onClick={closeMenu}>
          {siteCopy.nav.work}
        </NavHashLink>
        <NavHashLink smooth to="#contact" onClick={closeMenu}>
          {siteCopy.nav.contact}
        </NavHashLink>
        <button
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className="theme-toggle"
          onClick={toggleTheme}
          type="button"
        >
          <span className="theme-track">
            <span className="theme-dot"></span>
          </span>
          <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
        </button>
        <a href={profile.resume} download className="button" onClick={closeMenu}>
          {siteCopy.nav.resume}
        </a>
      </nav>
      <button
        aria-expanded={isActive ? 'true' : 'false'}
        aria-haspopup="true"
        aria-label={isActive ? 'Close menu' : 'Open menu'}
        className={isActive ? 'menu active' : 'menu'}
        onClick={() => {
          setActive(!isActive)
        }}
        type="button"
      >
        <span></span>
      </button>
    </Container>
  )
}
