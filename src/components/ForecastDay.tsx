import { ForecastDay as Day } from "@/lib/types";
import ForecastSlot from "./ForecastSlot";
import styles from "./Forecast.module.css";

export default function ForecastDay({ day }: { day: Day }) {
  return (
    <section className={styles.day}>
      <header className={styles.dayHeader}>
        <h2 className={styles.dayLabel}>{day.label}</h2>
        <p className={styles.range}>
          <span className={`${styles.high} mono`}>{day.highF}&deg;</span>
          <span className={styles.rangeSep}>/</span>
          <span className={`${styles.low} mono`}>{day.lowF}&deg;</span>
        </p>
      </header>
      <ul className={styles.slotRow}>
        {day.slots.map((slot) => (
          <ForecastSlot key={slot.timestamp} slot={slot} />
        ))}
      </ul>
    </section>
  );
}
