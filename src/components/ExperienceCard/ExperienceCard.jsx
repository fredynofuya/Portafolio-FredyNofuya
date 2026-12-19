import styles from './ExperienceCard.module.css';

function ExperienceCard({ entry }) {
  const { company, role, period, activities } = entry;

  return (
    <article className={styles.card}>
      <div className={styles.accentBar} aria-hidden="true"></div>
      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.company}>{company}</h3>
          <div className={styles.meta}>
            <span className={styles.role}>{role}</span>
            <span className={styles.separator} aria-hidden="true">·</span>
            <span className={styles.period}>{period}</span>
          </div>
        </div>
        {activities && activities.length > 0 && (
          <ul className={styles.activities} aria-label="Actividades realizadas">
            {activities.map((activity, idx) => (
              <li key={idx} className={styles.activity}>
                <span className={styles.bullet} aria-hidden="true">▸</span>
                {activity}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default ExperienceCard;
