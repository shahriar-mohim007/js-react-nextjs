// Helper module: default export + named export
export const currency = '$';

export default function formatPrice(amount) {
  return `${currency}${amount.toFixed(2)}`;
}
