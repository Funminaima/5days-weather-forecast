import Image from "next/image";
import { ForecastSlot as Slot } from "@/lib/types";
import styles from "./Forecast.module.css";

export default function ForecastSlot({ slot }: { slot: Slot }) {
  return (
    <li className={styles.slot}>
      <span className={`${styles.slotTime} mono`}>{slot.timeLabel}</span>
      <Image
        className={styles.icon}
        src={`https://openweathermap.org/img/wn/${slot.icon}@2x.png`}
        alt={slot.description}
        width={64}
        height={64}
      />
      <span className={`${styles.temp} mono`}>{slot.tempF}&deg;</span>
      <span className={styles.desc}>{slot.description}</span>
      <dl className={styles.meta}>
        <div>
          <dt>Feels</dt>
          <dd className="mono">{slot.feelsLikeF}&deg;</dd>
        </div>
        <div>
          <dt>Rain</dt>
          <dd className="mono" data-rain={slot.precipPct > 0 ? "" : undefined}>
            {slot.precipPct}%
          </dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd className="mono">{slot.windMph}</dd>
        </div>
      </dl>
    </li>
  );
}
