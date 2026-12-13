// Helper module: date helpers (also exports a function called 'format'!)
export function format(date) {
  return date.toISOString().slice(0, 10);
}
