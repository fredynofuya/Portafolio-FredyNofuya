import { useRef } from 'react';
import { skills } from '../../data/skills.js';
import SkillCard from '../../components/SkillCard/SkillCard.jsx';
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx';
import useIntersectionObserver from '../../hooks/useIntersectionObserver.js';
import styles from './Skills.module.css';

function Skills() {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef);

  return (
    <section
      id="habilidades"
      aria-labelledby="skills-title"
      ref={sectionRef}
      className={`section-animate${isVisible ? ' visible' : ''}`}
    >
      <div className={styles.container}>
        <SectionTitle title="Habilidades" id="skills-title" />

        <div className={styles.groups}>
          {skills.map(({ category, items }) => (
            <div key={category} className={styles.group}>
              <h3 className={styles.categoryHeading}>{category}</h3>
              <div className={styles.chipRow}>
                {items.map((item) => (
                  <SkillCard key={item} name={item} />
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
