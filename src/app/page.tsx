import Link from "next/link";
import ZipSearch from "@/components/ZipSearch";
import styles from "./page.module.css";

// Sample zips for the empty state.
const EXAMPLES = [
  { zip: "90210", place: "Beverly Hills" },
  { zip: "10001", place: "New York" },
  { zip: "60601", place: "Chicago" },
  { zip: "98101", place: "Seattle" },
];

export default function Home() {
  return (
    <main className={`page ${styles.hero}`}>
      <p className={styles.eyebrow}>5 days · 3-hour steps</p>
      <h1 className={styles.title}>
        Type a ZIP.
        <br />
        See the week ahead.
      </h1>
      <p className={styles.lede}>
        Enter any US ZIP code for a five-day forecast in three-hour increments,
        rendered on the server and ready to scan.
      </p>

      <ZipSearch autoFocus />

      <div className={styles.examples}>
        <span className={styles.examplesLabel}>Try one</span>
        <ul className={styles.exampleList}>
          {EXAMPLES.map((e) => (
            <li key={e.zip}>
              <Link href={`/weather/${e.zip}`} className={styles.exampleLink}>
                <span className="mono">{e.zip}</span>
                <span className={styles.examplePlace}>{e.place}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
