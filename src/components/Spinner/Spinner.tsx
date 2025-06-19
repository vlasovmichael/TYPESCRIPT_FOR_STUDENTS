import styles from './Spinner.module.scss';

const Spinner = () => {
  return (
    <div className={styles.spinner} role="status" aria-label="Loading">
      <svg className={styles.spinnerSvg} viewBox="0 0 50 50">
        <circle
          className={styles.path}
          cx="25"
          cy="25"
          r="20"
          fill="none"
          strokeWidth="5"
        />
      </svg>
    </div>
  );
};

export default Spinner;
