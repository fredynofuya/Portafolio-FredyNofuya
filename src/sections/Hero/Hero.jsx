import { useRef, useState } from 'react';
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

    </svg>
  );
}

function Hero() {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });
  const [spinning, setSpinning] = useState(false);

  function handleCoinSpin() {
    if (!spinning) setSpinning(true);
  }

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
          {/* Ring de luz + partículas — solo durante la animación */}
          {spinning && (
            <>
              <div className={styles.lightRing} aria-hidden="true" />
              <div className={styles.particle} aria-hidden="true" />
              <div className={styles.particle} aria-hidden="true" />
              <div className={styles.particle} aria-hidden="true" />
              <div className={styles.particle} aria-hidden="true" />
              <div className={styles.particle} aria-hidden="true" />
              <div className={styles.particle} aria-hidden="true" />
              <div className={styles.particle} aria-hidden="true" />
              <div className={styles.particle} aria-hidden="true" />
            </>
          )}
          <div
            className={`${styles.photoFrame}${spinning ? ` ${styles.spinning}` : ''}`}
            onClick={handleCoinSpin}
            onAnimationEnd={() => setSpinning(false)}
            role="button"
            tabIndex={0}
            aria-label="Efecto de levitación en foto"
            onKeyDown={(e) => e.key === 'Enter' && handleCoinSpin()}
          >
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
