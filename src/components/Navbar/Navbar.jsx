import { useState, useEffect, useCallback } from 'react';
import { FiDownload } from 'react-icons/fi';
import useScrollSpy from '../../hooks/useScrollSpy';
import { useLang } from '../../context/LanguageContext.jsx';
import { t } from '../../data/translations.js';
import styles from './Navbar.module.css';
import cvFile from '../../assets/cv/fredy-nofuya-cv.pdf';

const SECTION_IDS = ['inicio', 'sobre-mi', 'habilidades', 'experiencia', 'proyectos', 'educacion', 'contacto'];
const HREFS       = ['#inicio', '#sobre-mi', '#habilidades', '#experiencia', '#proyectos', '#educacion', '#contacto'];

function Navbar() {
  const { lang, toggle } = useLang();
  const labels = t.nav[lang];

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useScrollSpy(SECTION_IDS, 80);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleKeyDown = useCallback(
    (e) => { if (e.key === 'Escape' && menuOpen) setMenuOpen(false); },
    [menuOpen],
  );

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

        {/* Desktop nav */}
        <nav className={styles.nav} aria-label="Navegación principal">
          <ul className={styles.navList}>
            {HREFS.map((href, i) => (
              <li key={href}>
                <a
                  href={href}
                  className={`${styles.navLink} ${activeId === href.slice(1) ? styles.active : ''}`}
                >
                  {labels[i]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right controls */}
        <div className={styles.controls}>
          {/* Language toggle */}
          <button
            className={styles.langToggle}
            onClick={toggle}
            aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
            type="button"
          >
            <span className={lang === 'es' ? styles.langActive : styles.langInactive}>ESP</span>
            <span className={styles.langDivider}>|</span>
            <span className={lang === 'en' ? styles.langActive : styles.langInactive}>ENG</span>
          </button>

          {/* CV download */}
          <a href={cvFile} download className={styles.cvButtonDesktop}>
            <FiDownload aria-hidden="true" />
            {t.downloadCV[lang]}
          </a>
        </div>

        {/* Hamburger (mobile) */}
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

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Navegación móvil">
          <ul className={styles.mobileNavList}>
            {HREFS.map((href, i) => (
              <li key={href}>
                <a
                  href={href}
                  className={`${styles.mobileNavLink} ${activeId === href.slice(1) ? styles.active : ''}`}
                  onClick={handleLinkClick}
                >
                  {labels[i]}
                </a>
              </li>
            ))}
          </ul>

          {/* Language toggle (mobile) */}
          <div className={styles.mobileLangRow}>
            <button
              className={styles.langToggle}
              onClick={toggle}
              aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
              type="button"
            >
              <span className={lang === 'es' ? styles.langActive : styles.langInactive}>ESP</span>
              <span className={styles.langDivider}>|</span>
              <span className={lang === 'en' ? styles.langActive : styles.langInactive}>ENG</span>
            </button>
          </div>

          <a
            href={cvFile}
            download
            className={styles.cvButtonMobile}
            onClick={handleLinkClick}
          >
            <FiDownload aria-hidden="true" />
            {t.downloadCV[lang]}
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
