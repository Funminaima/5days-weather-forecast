import styles from "./page.module.css";

export default function Loading() {
  return (
    <main className="page">
      <div className={styles.skeletonHeader} />
      <div className={styles.skeletonRow} />
      <div className={styles.skeletonRow} />
      <p className={styles.loadingText}>Fetching the forecast…</p>
    </main>
  );
}
