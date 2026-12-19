import { useState, useEffect, useCallback } from 'react';
import useScrollSpy from '../../hooks/useScrollSpy';
import styles from './Navbar.module.css';
// Vite resolves this import at build time, producing a hashed URL that works in production.
// Place the actual PDF at src/assets/cv/fredy-nofuya-cv.pdf to enable the download.
import cvFile from '../../assets/cv/fredy-nofuya-cv.pdf';

const NAV_LINKS = [
  { href: '#inicio',      label: 'Inicio' },
  { href: '#sobre-mi',    label: 'Sobre mí' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#proyectos',   label: 'Proyectos' },
  { href: '#educacion',   label: 'Educación' },
  { href: '#contacto',    label: 'Contacto' },
];

const SECTION_IDS = NAV_LINKS.map((l) => l.href.slice(1));

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useScrollSpy(SECTION_IDS, 80);

  // Track scroll to apply backdrop-blur background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    },
    [menuOpen],
  );

  // Close mobile menu when a link is clicked
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.inner}>
        {/* Logo */}
        <a href="#inicio" className={styles.logo} aria-label="Ir al inicio">
          FANG
        </a>

        {/* Desktop nav links */}
        <nav className={styles.nav} aria-label="Navegación principal">
          <ul className={styles.navList}>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`${styles.navLink} ${
                    activeId === href.slice(1) ? styles.active : ''
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CV download button */}
        <a
          href={cvFile}
          download
          className={styles.cvButtonDesktop}
        >
          Descargar CV
        </a>

        {/* Hamburger button (mobile only) */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          type="button"
        >
          <span className={styles.bar} />
          <span className={styles.bar} />
          <span className={styles.bar} />
        </button>
      </div>

      {/* Mobile slide-down menu */}
      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Navegación móvil">
          <ul className={styles.mobileNavList}>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`${styles.mobileNavLink} ${
                    activeId === href.slice(1) ? styles.active : ''
                  }`}
                  onClick={handleLinkClick}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={cvFile}
            download
            className={styles.cvButtonMobile}
            onClick={handleLinkClick}
          >
            Descargar CV
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
