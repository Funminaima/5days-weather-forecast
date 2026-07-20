export type TemperatureUnit = "C" | "F";

export function celsiusToFahrenheit(celsius: number): number {
  return Math.round((celsius * 9) / 5 + 32);
}

export function formatTemp(celsius: number, unit: TemperatureUnit): string {
  const value = unit === "F" ? celsiusToFahrenheit(celsius) : Math.round(celsius);
  return `${value}\u00b0`;
}
