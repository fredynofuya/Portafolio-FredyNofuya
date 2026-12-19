import { useRef } from 'react';
import { projects } from '../../data/projects.js';
import ProjectCard from '../../components/ProjectCard/ProjectCard.jsx';
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx';
import useIntersectionObserver from '../../hooks/useIntersectionObserver.js';
import styles from './Projects.module.css';

function Projects() {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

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
          title="Proyectos"
          subtitle="Proyectos que demuestran mis habilidades técnicas"
        />
        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={{ ...project, technologies: project.tech }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
