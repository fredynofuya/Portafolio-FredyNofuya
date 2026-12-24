import { useRef } from 'react';
import { projects } from '../../data/projects.js';
import ProjectCard from '../../components/ProjectCard/ProjectCard.jsx';
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx';
import useIntersectionObserver from '../../hooks/useIntersectionObserver.js';
import { useLang } from '../../context/LanguageContext.jsx';
import { t } from '../../data/translations.js';
import styles from './Projects.module.css';

function Projects() {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });
  const { lang } = useLang();
  const pr = t.projects;

  // Merge static data (tech, repoUrl, image) with translated text
  const translatedProjects = pr.items[lang].map((item) => {
    const base = projects.find((p) => p.id === item.id) || {};
    return { ...base, ...item, technologies: base.tech };
  });

  return (
    <section
      id="proyectos"
      aria-labelledby="projects-title"
      ref={sectionRef}
      className={`${styles.section} section-animate${isVisible ? ' visible' : ''}`}
    >
      <div className={styles.container}>
        <SectionTitle
          id="projects-title"
          title={pr.title[lang]}
          subtitle={pr.subtitle[lang]}
        />
        <div className={styles.grid}>
          {translatedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
