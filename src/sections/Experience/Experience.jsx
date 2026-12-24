import { useRef } from 'react';
import ExperienceCard from '../../components/ExperienceCard/ExperienceCard.jsx';
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx';
import useIntersectionObserver from '../../hooks/useIntersectionObserver.js';
import { useLang } from '../../context/LanguageContext.jsx';
import { t } from '../../data/translations.js';
import styles from './Experience.module.css';

function Experience() {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef);
  const { lang } = useLang();
  const ex = t.experience;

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
          title={ex.title[lang]}
          subtitle={ex.subtitle[lang]}
        />
        <div className={styles.timeline}>
          {ex.entries[lang].map((entry, idx) => (
            <ExperienceCard key={idx} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
