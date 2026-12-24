export function formatSeconds(milliseconds: number) {
  return `${(milliseconds / 1000).toFixed(2)} s`;
}

export function formatKilobytes(bytes: number) {
  return `${Math.round(bytes / 1000)} kB`;
}

export function formatLines(count: number) {
  return `${count.toLocaleString("en")} lines`;
}
