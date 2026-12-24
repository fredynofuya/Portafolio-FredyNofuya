import { useRef } from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx';
import useIntersectionObserver from '../../hooks/useIntersectionObserver.js';
import { useLang } from '../../context/LanguageContext.jsx';
import { t } from '../../data/translations.js';
import styles from './Education.module.css';

function Education() {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef);
  const { lang } = useLang();
  const ed = t.education;

  return (
    <section
      id="educacion"
      aria-labelledby="education-title"
      ref={sectionRef}
      className={`${styles.section} section-animate${isVisible ? ' visible' : ''}`}
    >
      <div className={styles.container}>
        <SectionTitle
          title={ed.title[lang]}
          subtitle={ed.subtitle[lang]}
        />
        <div className={styles.grid}>
          {ed.entries[lang].map((item, idx) => (
            <article key={idx} className={styles.card}>
              <div className={styles.accentBar} aria-hidden="true" />
              <div className={styles.content}>
                <h3 className={styles.institution}>{item.institution}</h3>
                <p className={styles.degree}>{item.degree}</p>
                <span className={styles.year}>{item.year}</span>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.grid}>
          {ed.certifications[lang].map((item, idx) => (
            <article key={idx} className={styles.card}>
              <div className={styles.accentBar} aria-hidden="true" />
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
