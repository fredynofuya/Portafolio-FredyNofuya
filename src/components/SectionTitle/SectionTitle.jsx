import styles from './SectionTitle.module.css';

function SectionTitle({ title, subtitle, id }) {
  return (
    <div className={styles.wrapper}>
      <h2 id={id} className={styles.title}>
        {title}
        <span className={styles.underline} aria-hidden="true"></span>
      </h2>
      {subtitle && (
        <p className={styles.subtitle}>{subtitle}</p>
      )}
    </div>
  );
}

export default SectionTitle;
