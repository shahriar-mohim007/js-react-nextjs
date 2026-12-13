// Helper module: keeps a private counter
const step = 1; // not exported, so private to this file
let count = 0;

export function increment() {
  count += step;
}

export function getCount() {
  return count;
}
