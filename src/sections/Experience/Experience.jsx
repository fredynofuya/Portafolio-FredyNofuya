import { useRef } from 'react';
import { experience } from '../../data/experience.js';
import ExperienceCard from '../../components/ExperienceCard/ExperienceCard.jsx';
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx';
import useIntersectionObserver from '../../hooks/useIntersectionObserver.js';
import styles from './Experience.module.css';

function Experience() {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef);

  return (
    <section
      id="experiencia"
      aria-labelledby="experience-title"
      ref={sectionRef}
      className={`${styles.section} section-animate${isVisible ? ' visible' : ''}`}
    >
      <div className={styles.container}>
        <SectionTitle
          id="experience-title"
          title="Experiencia"
          subtitle="Mi trayectoria profesional"
        />
        <div className={styles.timeline}>
          {experience.map((entry, idx) => (
            <ExperienceCard key={idx} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
