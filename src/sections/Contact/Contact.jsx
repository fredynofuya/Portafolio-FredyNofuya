import { useRef } from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx';
import ContactForm from '../../components/ContactForm/ContactForm.jsx';
import useIntersectionObserver from '../../hooks/useIntersectionObserver.js';
import styles from './Contact.module.css';

const GITHUB_URL = 'https://github.com/FredyNofuya';
const EMAIL = 'fredynofuya@udea.edu.co.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/fredynofuya'; // Set to a URL string once available

const GitHubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

function Contact() {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef);

  return (
    <section
      id="contacto"
      aria-labelledby="contact-title"
      ref={sectionRef}
      className={`${styles.section} section-animate${isVisible ? ' visible' : ''}`}
    >
      <div className={styles.container}>
        <SectionTitle
          id="contact-title"
          title="Contáctame"
          subtitle="¿Tienes un proyecto en mente? Hablemos."
        />

        <div className={styles.layout}>
          {/* Info panel */}
          <div className={styles.infoPanel}>
            <h3 className={styles.infoHeading}>¿Hablamos?</h3>
            <p className={styles.infoText}>
              Estoy abierto a nuevas oportunidades, colaboraciones y proyectos
              interesantes. Si tienes una idea o quieres ponerte en contacto, no
              dudes en escribirme.
            </p>

            <ul className={styles.contactDetails}>
              <li className={styles.detailItem}>
                <span className={styles.detailLabel}>Email</span>
                <a
                  href={`mailto:${EMAIL}`}
                  className={styles.detailLink}
                >
                  {EMAIL}
                </a>
              </li>
              <li className={styles.detailItem}>
                <span className={styles.detailLabel}>Ubicación</span>
                <span className={styles.detailValue}>Medellín, Colombia</span>
              </li>
            </ul>

            <div className={styles.socialLinks}>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Perfil de GitHub de Fredy Nofuya"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>

              {LINKEDIN_URL && (
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Perfil de LinkedIn de Fredy Nofuya"
                >
                  <LinkedInIcon />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </div>

          {/* Contact form */}
          <div className={styles.formPanel}>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
