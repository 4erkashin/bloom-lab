export function formatSeconds(seconds: number) {
  return `${seconds.toFixed(2)} s`;
}

export function formatKilobytes(bytes: number) {
  return `${Math.round(bytes / 1000)} kB`;
}

export function formatCount(count: number) {
  return count.toLocaleString("en");
}
