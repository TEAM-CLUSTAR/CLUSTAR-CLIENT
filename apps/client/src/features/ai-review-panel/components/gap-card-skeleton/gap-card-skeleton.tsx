import * as styles from './gap-card-skeleton.css';

const GapCardSkeleton = () => {
  return (
    <div className={styles.container}>
      <div className={styles.tag} />
      <div className={styles.title} />
      <div className={styles.description}>
        <div className={styles.firstLine} />
        <div className={styles.secondLine} />
      </div>
    </div>
  );
};

export default GapCardSkeleton;
