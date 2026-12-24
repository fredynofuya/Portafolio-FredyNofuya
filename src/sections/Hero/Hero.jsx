import { useRef } from 'react';
import SocialLinks from '../../components/SocialLinks/SocialLinks';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import styles from './Hero.module.css';

import cvFile from '../../assets/cv/fredy-nofuya-cv.pdf';
import df from '../../assets/images/hero-photo.png';
import credencial1 from '../../assets/images/hero-credencial1.png';
import credencial2 from '../../assets/images/hero-credencial2.png';

const PHOTO_SRC =df; 

function HeroDecoration() {
  return (
    <svg
      className={styles.decoration}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      
      <defs>
        {/* Cyan radial gradient */}
        <radialGradient id="grad-cyan" cx="30%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#16B8C4" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#16B8C4" stopOpacity="0" />
        </radialGradient>
        {/* Blue radial gradient */}
        <radialGradient id="grad-blue" cx="70%" cy="60%" r="60%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
        {/* Dot pattern */}
        <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="rgba(22,184,196,0.18)" />
        </pattern>
      </defs>

      {/* Dot grid background */}
      <rect width="100%" height="100%" fill="url(#dots)" />

      {/* Radial gradient blobs */}
      <rect width="100%" height="100%" fill="url(#grad-cyan)" />
      <rect width="100%" height="100%" fill="url(#grad-blue)" />

      {/* Decorative circuit-like path */}
      <g stroke="rgba(22,184,196,0.25)" strokeWidth="1.5" fill="none">
        <path d="M 80 160 L 80 130 L 160 130 L 160 90 L 230 90" />
        <circle cx="80" cy="160" r="4" fill="rgba(216, 237, 239, 0.47)" stroke="none" />
        <circle cx="80" cy="130" r="3" fill="rgba(59,130,246,0.4)" stroke="none" />
        <circle cx="160" cy="130" r="3" fill="rgba(22,184,196,0.3)" stroke="none" />
        <circle cx="160" cy="90" r="3" fill="rgba(59,130,246,0.4)" stroke="none" />
        <circle cx="230" cy="90" r="4" fill="rgba(216, 237, 239, 0.47)" stroke="none" />
        <path d="M 1230 650 L 1300 650 L 1300 620 L 1350 620 L 1350 580" />
        <circle cx="1230" cy="650" r="4" fill="rgba(59,130,246,0.4)" stroke="none" />
        <circle cx="1300" cy="650" r="3" fill="rgba(22,184,196,0.3)" stroke="none" />
        <circle cx="1300" cy="620" r="3" fill="rgba(216, 237, 239, 0.47)" stroke="none" />
        <circle cx="1350" cy="620" r="3" fill="rgba(22,184,196,0.3)" stroke="none" />
        <circle cx="1350" cy="580" r="4" fill="rgba(59,130,246,0.4)" stroke="none" />
      </g>
    </svg>
  );
}

function Hero() {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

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

          <h2 className={styles.title}>
            Bioengineer &amp; Software Developer 
          </h2>

          <p className={styles.description}>
            Combining healthcare knowledge with modern software engineering to build
            meaningful digital solutions. Passionate about clean code, intuitive
            interfaces, and technology that improves lives.
          </p>

          <div className={styles.cta}>
            <a href="#proyectos" className={styles.btnPrimary}>
              Ver proyectos
            </a>
            <a
              href={cvFile}
              download
              className={styles.btnOutline}
            >
              Descargar CV
            </a>
          </div>

          <SocialLinks
            github="https://github.com/fredynofuya"
            linkedin="https://www.linkedin.com/in/fredynofuya/"
          />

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
        </div>
      </div>

      
    </section>
  );
}

export default Hero;
