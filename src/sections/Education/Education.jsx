import { useRef } from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx';
import useIntersectionObserver from '../../hooks/useIntersectionObserver.js';
import styles from './Education.module.css';

const educationData = [
  {
    institution: 'Servicio Nacional de Aprendizaje',
    degree: 'Técnico procesamiento de pruebas de software',
    year: '2026',
  },
  {
    institution: 'Universidad de Antioquia',
    degree: 'Bioingeniero',
    year: '2025',
  },
  {
    institution: 'Institución Educativa PIO XII',
    degree: 'Bachiller',
    year: '2011',
  },
];

const certificacionData = [
  {
    institution:'Institución Universitaria ESUMER',
    degree:'IA Aplicada y Automatización de Procesos con IA Generativa',
    year:'2026',
  },
  {
    institution:'Facultad de Ingeniería UdeA & Ubicua Technology',
    degree:'Lenguaje de Programación Javascript Componente completo',
    year:'2026',
  },
]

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
        
        <div className={styles.grid}>
          {certificacionData.map((item, idx) => (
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
