import styles from './TechTag.module.css';

function TechTag({ label }) {
  return (
    <span className={styles.tag}>
      {label}
    </span>
  );
}

export default TechTag;
