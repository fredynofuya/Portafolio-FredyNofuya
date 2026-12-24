import { useRef } from 'react';
import { FaRocket, FaEnvelope } from 'react-icons/fa';
import SocialLinks from '../../components/SocialLinks/SocialLinks';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import { useLang } from '../../context/LanguageContext.jsx';
import { t } from '../../data/translations.js';
import styles from './Hero.module.css';

import cvFile from '../../assets/cv/fredy-nofuya-cv.pdf';
import df from '../../assets/images/hero-photo.png';
import credencial1 from '../../assets/images/hero-credencial1.png';
import credencial2 from '../../assets/images/hero-credencial2.png';

const PHOTO_SRC = df;

function HeroDecoration() {
  return (
    <svg
      className={styles.decoration}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="grad-cyan" cx="30%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#16B8C4" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#16B8C4" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="grad-blue" cx="70%" cy="60%" r="60%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
        <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="rgba(22,184,196,0.18)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dots)" />
      <rect width="100%" height="100%" fill="url(#grad-cyan)" />
      <rect width="100%" height="100%" fill="url(#grad-blue)" />
    </svg>
  );
}

function Hero() {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });
  const { lang } = useLang();
  const h = t.hero;

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className={`${styles.hero} section-animate${isVisible ? ' visible' : ''}`}
      aria-labelledby="hero-heading"
    >
      <HeroDecoration />

      <div className={styles.container}>
        {/* ── Text Column ── */}
        <div className={styles.textColumn}>
          <h1 id="hero-heading" className={styles.name}>Fredy Nofuya</h1>

          <h2 className={styles.title}>{h.title[lang]}</h2>

          <p className={styles.description}>{h.description[lang]}</p>

          <div className={styles.cta}>
            <a href="#proyectos" className={styles.btnPrimary}>
              <FaRocket className={styles.btnIcon} aria-hidden="true" />
              {h.cta[lang]}
            </a>
            <a href="#contacto" className={styles.btnOutline}>
              <FaEnvelope className={styles.btnIcon} aria-hidden="true" />
              {h.ctaContact[lang]}
            </a>
          </div>

          <SocialLinks
            github="https://github.com/fredynofuya"
            linkedin="https://www.linkedin.com/in/fredynofuya/"
          />
        </div>

        {/* ── Photo Column ── */}
        <div className={styles.photoColumn}>
          <div className={styles.photoFrame}>
            {PHOTO_SRC ? (
              <img
                src={PHOTO_SRC}
                alt="Foto de perfil de Fredy Alexander Nofuya"
                loading="eager"
                className={styles.photo}
              />
            ) : (
              <div className={styles.photoPlaceholder} aria-hidden="true" />
            )}
          </div>

          {/* ── Credentials ── */}
          <div className={styles.credentialsRow} aria-label="Credenciales obtenidas">
            <img
              src={credencial1}
              alt="Credencial Habilidades Digitales – Estudiante Certificado, Universidad de Antioquia"
              loading="lazy"
              className={styles.credentialBadge}
            />
            <img
              src={credencial2}
              alt="Credencial IA Aplicada y Automatización de Procesos con IA Generativa – Esumer, 92 horas"
              loading="lazy"
              className={styles.credentialBadge}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
