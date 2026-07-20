"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./ZipSearch.module.css";

export default function ZipSearch({ autoFocus = false }: { autoFocus?: boolean }) {
  const router = useRouter();
  const [zip, setZip] = useState("");
  const [error, setError] = useState<string | null>(null);

  function submit() {
    const trimmed = zip.trim();
    if (!/^\d{5}$/.test(trimmed)) {
      setError("Enter a five-digit US ZIP code.");
      return;
    }
    setError(null);
    router.push(`/weather/${trimmed}`);
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.field}>
        <input
          className={`${styles.input} mono`}
          inputMode="numeric"
          pattern="\d*"
          maxLength={5}
          placeholder="90210"
          aria-label="US ZIP code"
          autoFocus={autoFocus}
          value={zip}
          onChange={(e) => {
            setZip(e.target.value.replace(/\D/g, "").slice(0, 5));
            if (error) setError(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
          }}
        />
        <button className={styles.button} onClick={submit}>
          See forecast
        </button>
      </div>
      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : (
        <p className={styles.hint}>Five digits, US only.</p>
      )}
    </div>
  );
}
