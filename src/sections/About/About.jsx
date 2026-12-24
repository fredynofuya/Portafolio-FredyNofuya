import { useRef } from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import { useLang } from '../../context/LanguageContext.jsx';
import { t } from '../../data/translations.js';
import styles from './About.module.css';

function About() {
  const ref = useRef(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });
  const { lang } = useLang();
  const a = t.about;

  return (
    <section
      id="sobre-mi"
      ref={ref}
      className={`section-animate ${isVisible ? 'visible' : ''} ${styles.about}`}
      aria-labelledby="about-title"
    >
      <div className={styles.container}>
        <SectionTitle id="about-title" title={a.title[lang]} />

        <div className={styles.content}>
          <p
            className={styles.paragraph}
            dangerouslySetInnerHTML={{ __html: a.p1[lang] }}
          />
          <p
            className={styles.paragraph}
            dangerouslySetInnerHTML={{ __html: a.p2[lang] }}
          />
          <p
            className={styles.paragraph}
            dangerouslySetInnerHTML={{ __html: a.p3[lang] }}
          />
        </div>
      </div>
    </section>
  );
}

export default About;
