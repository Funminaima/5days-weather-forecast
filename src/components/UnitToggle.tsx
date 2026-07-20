"use client";

import { useTemperatureUnit } from "./TemperatureUnitContext";
import styles from "./UnitToggle.module.css";

export default function UnitToggle() {
  const { unit, setUnit } = useTemperatureUnit();

  return (
    <div className={styles.wrap} role="group" aria-label="Temperature unit">
      <button
        type="button"
        className={`${styles.option} mono ${unit === "C" ? styles.active : ""}`}
        aria-pressed={unit === "C"}
        onClick={() => setUnit("C")}
      >
        &deg;C
      </button>
      <button
        type="button"
        className={`${styles.option} mono ${unit === "F" ? styles.active : ""}`}
        aria-pressed={unit === "F"}
        onClick={() => setUnit("F")}
      >
        &deg;F
      </button>
    </div>
  );
}
