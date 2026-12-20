import { useRef } from 'react';
import SocialLinks from '../../components/SocialLinks/SocialLinks';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import styles from './Hero.module.css';
// Vite resolves this import at build time, producing a hashed URL that works in production.
// Place the actual PDF at src/assets/cv/fredy-nofuya-cv.pdf to enable the download.
import cvFile from '../../assets/cv/fredy-nofuya-cv.pdf';
import df from '../../assets/images/hero-photo.png';
// Check if the hero photo exists; Vite will throw on unknown assets at build time,
// so we detect availability at import time with a try/catch via dynamic import would
// require async — instead we rely on a simple boolean flag controlled here.
// Since the asset is not present, we render a gradient placeholder div.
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
        <radialGradient id="grad-blue" cx="70%" cy="60%" r="50%">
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
        <path d="M 60 120 L 60 80 L 140 80 L 140 40 L 220 40" />
        <circle cx="60" cy="120" r="4" fill="rgba(22,184,196,0.4)" stroke="none" />
        <circle cx="140" cy="80" r="3" fill="rgba(22,184,196,0.3)" stroke="none" />
        <circle cx="220" cy="40" r="3" fill="rgba(59,130,246,0.4)" stroke="none" />
        <path d="M 80 200 L 80 240 L 160 240 L 160 280" />
        <circle cx="80" cy="200" r="4" fill="rgba(22,184,196,0.4)" stroke="none" />
        <circle cx="160" cy="240" r="3" fill="rgba(22,184,196,0.3)" stroke="none" />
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
          <h1 id="hero-heading" className={styles.name}>Fredy Alexander Nofuya Garreta</h1>

          <h2 className={styles.title}>
            Biomedical Engineer &amp; Full Stack Developer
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
            github="https://github.com/FredyAlexander"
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
        </div>
      </div>
    </section>
  );
}

export default Hero;
