import type { Metadata } from "next";
import Link from "next/link";
import ForecastDay from "@/components/ForecastDay";
import UnitToggle from "@/components/UnitToggle";
import { TemperatureUnitProvider } from "@/components/TemperatureUnitContext";
import { getForecast } from "@/lib/weather";
import { ForecastFetchError, InvalidZipError } from "@/lib/types";
import styles from "./page.module.css";

// params is a Promise in Next 15.
type PageProps = { params: Promise<{ zip: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { zip } = await params;
  return {
    title: `Forecast for ${zip} · ZIP Forecast`,
  };
}

export default async function WeatherPage({ params }: PageProps) {
  const { zip } = await params;
  try {
    const forecast = await getForecast(zip);

    return (
      <TemperatureUnitProvider>
        <main className="page">
          <BackLink />
          <header className={`${styles.header} reveal`}>
            <p className={styles.eyebrow}>5-day forecast · 3-hour steps</p>
            <div className={styles.placeRow}>
              <h1 className={styles.place}>
                {forecast.location.name}
                <span className={`${styles.zip} mono`}>
                  {forecast.location.zip}
                </span>
              </h1>
              <UnitToggle />
            </div>
          </header>

          <div className="reveal">
            {forecast.days.map((day) => (
              <ForecastDay key={day.key} day={day} />
            ))}
          </div>
        </main>
      </TemperatureUnitProvider>
    );
  } catch (err) {
    return <ForecastError zip={zip} error={err} />;
  }
}

function BackLink() {
  return (
    <Link href="/" className={styles.back}>
      &larr; Search another ZIP
    </Link>
  );
}

function ForecastError({ zip, error }: { zip: string; error: unknown }) {
  const isBadZip = error instanceof InvalidZipError;
  const isUpstream = error instanceof ForecastFetchError;

  const message = isBadZip
    ? `We couldn't find a US location for ZIP ${zip}. Check the digits and try again.`
    : isUpstream
    ? "The weather service didn't respond. This is usually temporary."
    : "Something went wrong loading this forecast.";

  return (
    <main className="page">
      <BackLink />
      <div className={styles.errorBox}>
        <p className={styles.eyebrow}>
          {isBadZip ? "ZIP not found" : "Forecast unavailable"}
        </p>
        <h1 className={styles.errorTitle}>{message}</h1>
        <Link href="/" className={styles.errorAction}>
          Back to search
        </Link>
      </div>
    </main>
  );
}
