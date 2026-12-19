import { useRef } from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx';
import useIntersectionObserver from '../../hooks/useIntersectionObserver.js';
import styles from './Education.module.css';

const educationData = [
  {
    institution: 'Universidad de Antioquia (UdeA)',
    degree: 'Ingeniería Biomédica (Bioingeniería)',
    year: 'Egreso esperado: 2025',
  },
  {
    institution: 'SENA',
    degree: 'Técnico en Análisis y Desarrollo de Software',
    year: 'Egreso esperado: 2026',
  },
  {
    institution: 'Inglés B2',
    degree: 'Nivel certificado — Autoaprendizaje',
    year: 'En curso',
  },
];

function Education() {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef);

  return (
    <section
      id="educacion"
      aria-labelledby="education-title"
      ref={sectionRef}
      className={`${styles.section} section-animate${isVisible ? ' visible' : ''}`}
    >
      <div className={styles.container}>
        <SectionTitle
          id="education-title"
          title="Educación"
          subtitle="Formación académica y certificaciones"
        />
        <div className={styles.grid}>
          {educationData.map((item, idx) => (
            <article key={idx} className={styles.card}>
              <div className={styles.accentBar} aria-hidden="true"></div>
              <div className={styles.content}>
                <h3 className={styles.institution}>{item.institution}</h3>
                <p className={styles.degree}>{item.degree}</p>
                <span className={styles.year}>{item.year}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
