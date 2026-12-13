// Helper module: money helpers
export function format(amount) {
  return `$${amount.toFixed(2)}`;
}

export function parse(text) {
  return Number(text);
}

export const version = '1.0';
