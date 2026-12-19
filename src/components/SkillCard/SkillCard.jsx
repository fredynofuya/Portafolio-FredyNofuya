import styles from './SkillCard.module.css';

function SkillCard({ name }) {
  return (
    <span className={styles.card}>
      {name}
    </span>
  );
}

export default SkillCard;
