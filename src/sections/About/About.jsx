import { useRef } from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import styles from './About.module.css';

function About() {
  const ref = useRef(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

  return (
    <section
      id="sobre-mi"
      ref={ref}
      className={`section-animate ${isVisible ? 'visible' : ''} ${styles.about}`}
      aria-labelledby="about-title"
    >
      <div className={styles.container}>
        <SectionTitle id="about-title" title="Sobre Mí" />

        <div className={styles.content}>
          <p className={styles.paragraph}>
            Soy <strong>Bioingeniero</strong> de la{' '}
            <strong>Universidad de Antioquia</strong>. Formación complementaria
            en procesamiento de pruebas de software <strong>QA</strong> y desarrollo 
            tecnólogico. 
          </p>

          <p className={styles.paragraph}>
            Cuento con experiencia práctica desarrollando aplicaciones web{' '}
            <strong>full stack</strong> con <strong>React</strong>,{' '}
            <strong>SpringBot</strong> y <strong>Java</strong>, gestión de bases de
            datos relacionales y no relacionales, e integración de sistemas{' '}
            <strong>IoT</strong>. He trabajado con{' '}
            <strong>Sumimedical SAS</strong> desarrollando software médico a medida.
          </p>

          <p className={styles.paragraph}>
            Me apasiona aprender nuevas tecnologías y aplicarlas para resolver
            problemas reales. Manejo el inglés a nivel <strong>B2</strong>, lo que me
            permite colaborar en entornos internacionales y acceder a documentación
            técnica actualizada.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
