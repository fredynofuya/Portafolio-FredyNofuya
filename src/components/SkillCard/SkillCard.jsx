import styles from './SkillCard.module.css';

/**
 * SkillCard
 * Muestra un icono SVG + nombre de la tecnología.
 * El color del icono se pasa como prop y se aplica como CSS custom property
 * para que el glow y el hover sean dinámicos sin JS extra.
 */
function SkillCard({ name, icon: Icon, color, index = 0 }) {
  return (
    <div
      className={styles.card}
      style={{
        '--icon-color': color,
        '--delay': `${index * 60}ms`,
      }}
      title={name}
    >
      <span className={styles.iconWrap} aria-hidden="true">
        <Icon className={styles.icon} />
      </span>
      <span className={styles.label}>{name}</span>
    </div>
  );
}

export default SkillCard;
