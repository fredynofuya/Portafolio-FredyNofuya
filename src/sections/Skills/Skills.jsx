import { useRef } from 'react';
import { skills } from '../../data/skills.js';
import SkillCard from '../../components/SkillCard/SkillCard.jsx';
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx';
import useIntersectionObserver from '../../hooks/useIntersectionObserver.js';
import { useLang } from '../../context/LanguageContext.jsx';
import { t } from '../../data/translations.js';
import styles from './Skills.module.css';

function Skills() {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.05 });
  const { lang } = useLang();

  return (
    <section
      id="habilidades"
      aria-labelledby="skills-title"
      ref={sectionRef}
      className={`section-animate${isVisible ? ' visible' : ''}`}
    >
      <div className={styles.container}>
        <SectionTitle title={t.skills.title[lang]} id="skills-title" />

        <div className={styles.groups}>
          {skills.map(({ category, category_en, categoryIcon: CatIcon, items }, groupIndex) => (
            <div
              key={category}
              className={styles.group}
              style={{ '--group-delay': `${groupIndex * 80}ms` }}
            >
              <div className={styles.categoryHeader}>
                <span className={styles.categoryIconWrap} aria-hidden="true">
                  <CatIcon className={styles.categoryIcon} />
                </span>
                <h3 className={styles.categoryHeading}>
                  {lang === 'en' ? category_en : category}
                </h3>
              </div>

              <div className={styles.chipRow}>
                {isVisible &&
                  items.map((item, i) => (
                    <SkillCard
                      key={item.name}
                      name={item.name}
                      icon={item.icon}
                      color={item.color}
                      index={groupIndex * items.length + i}
                    />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
