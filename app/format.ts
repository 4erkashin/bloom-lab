export function formatRatio(ratio: number) {
  return `${ratio.toFixed(2)}×`;
}

export function formatKilobytes(bytes: number) {
  return `${Math.round(bytes / 1000)} kB`;
}

export function formatCount(count: number) {
  return count.toLocaleString("en");
}
